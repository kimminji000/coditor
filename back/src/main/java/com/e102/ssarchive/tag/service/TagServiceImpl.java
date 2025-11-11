package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.dto.request.ProjectTagsRequest;
import com.e102.ssarchive.project.dto.response.ProjectForTagResponse;
import com.e102.ssarchive.project.dto.response.ProjectListByTagResponse;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectTag;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.project.repository.ProjectTagRepository;
import com.e102.ssarchive.search.entity.TagDocument;
import com.e102.ssarchive.search.mapper.TagDocumentMapper;
import com.e102.ssarchive.search.repository.TagSearchRepository;
import com.e102.ssarchive.tag.dto.response.RelatedTagResponse;
import com.e102.ssarchive.tag.dto.response.TagCountStats; // ⭐️ Import 추가
import com.e102.ssarchive.tag.dto.response.TagDetailResponse;
import com.e102.ssarchive.tag.dto.response.TagListResponse;
import com.e102.ssarchive.tag.dto.response.TagSummaryResponse;
import com.e102.ssarchive.tag.dto.response.UsageTrendResponse;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.entity.TagType;
import com.e102.ssarchive.tag.repository.TagCacheRepository;
import com.e102.ssarchive.tag.repository.TagRepository;
import com.e102.ssarchive.tag.service.TagExtractor.ExtractedTagInfo;
import java.net.ConnectException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map; // ⭐️ Import 추가
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException; // ⭐️ Import 추가
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.redis.connection.StringRedisConnection; // ⭐️ Import 추가
import org.springframework.data.redis.core.RedisCallback; // ⭐️ Import 추가
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ZSetOperations.TypedTuple;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClientRequestException;

@Slf4j
@Service
@RequiredArgsConstructor
public class TagServiceImpl implements TagService {

    private final ProjectRepository projectRepository;
    private final StringRedisTemplate redisTemplate;
    private final TagRepository tagRepository;
    private final ProjectTagRepository projectTagRepository;
    private final AiServerClient aiServerClient;
    private final TagSearchRepository tagSearchRepository;
    private final TagExtractor tagExtractor;
    private final TagSaveService tagSaveService;

    private static final String ZSET_KEY_ALL = "tag:project:count";
    private static final String ZSET_KEY_PREFIX = "tag:project:count:";
    private static final String HASH_KEY_PREFIX = "tag:info:";
    private final TagCacheRepository tagCacheRepository;

    // ⭐️ (1) 타입별 ZSET 키 상수 정의
    private static final String ZSET_KEY_TECH = ZSET_KEY_PREFIX + TagType.TECH.name();
    private static final String ZSET_KEY_DOMAIN = ZSET_KEY_PREFIX + TagType.DOMAIN.name();
    private static final String ZSET_KEY_FEATURE = ZSET_KEY_PREFIX + TagType.FEATURE.name();

    @Override
    @Transactional(readOnly = true)
    public TagListResponse getTags(TagType tagType, Pageable pageable) {
        String zsetKey = (tagType == null) ? ZSET_KEY_ALL : ZSET_KEY_PREFIX + tagType.name();

        long start = pageable.getOffset();
        long end = start + pageable.getPageSize();

        Set<TypedTuple<String>> zsetResults = redisTemplate.opsForZSet()
            .reverseRangeWithScores(zsetKey, start, end);

        // ⭐️ (2) 결과가 없어도 개수 통계는 조회
        if (zsetResults == null || zsetResults.isEmpty()) {
            return TagListResponse.builder()
                .content(Collections.emptyList())
                .hasNext(false)
                .lastId(start > 0 ? start - 1 : 0)
                .counts(getTagCountsFromRedis()) // ⭐️ 통계 추가
                .build();
        }

        boolean hasNext = zsetResults.size() > pageable.getPageSize();

        List<TypedTuple<String>> pageContent = zsetResults.stream()
            .limit(pageable.getPageSize())
            .toList();

        List<String> tagUuids = pageContent.stream()
            .map(TypedTuple::getValue)
            .toList();

        Map<String, Integer> projectCounts = pageContent.stream()
            .collect(Collectors.toMap(
                TypedTuple::getValue,
                tuple -> {
                    Double score = tuple.getScore();
                    return score == null ? 0 : score.intValue();
                }
            ));

        List<TagSummaryResponse> tagSummaryResponses = getTagInfosFromRedis(tagUuids,
            projectCounts);

        // ⭐️ (3) 개수 통계 조회
        TagCountStats tagCounts = getTagCountsFromRedis();

        long lastId = start + tagSummaryResponses.size() - 1;

        // ⭐️ (4) 최종 응답에 통계 추가
        return TagListResponse.builder()
            .content(tagSummaryResponses)
            .hasNext(hasNext)
            .lastId(lastId)
            .counts(tagCounts) // ⭐️ 통계 추가
            .build();
    }

    /**
     * ⭐️ (5) Redis에서 전체/타입별 태그 개수를 조회하는 새 메서드
     */
    private TagCountStats getTagCountsFromRedis() {
        List<Object> results;
        try {
            // Redis Pipeline을 사용해 4개 ZSET의 ZCARD(개수)를 한 번의 요청으로 가져옵니다.
            results = redisTemplate.executePipelined((RedisCallback<Object>) connection -> {
                StringRedisConnection stringConn = (StringRedisConnection) connection;
                // 순서: 0=ALL, 1=TECH, 2=DOMAIN, 3=FEATURE
                stringConn.zCard(ZSET_KEY_ALL);
                stringConn.zCard(ZSET_KEY_TECH);
                stringConn.zCard(ZSET_KEY_DOMAIN);
                stringConn.zCard(ZSET_KEY_FEATURE);
                return null;
            });

            // null이거나 결과 개수가 4개가 아니면 빈 값 리턴
            if (results == null || results.size() != 4 || results.contains(null)) {
                log.warn("[Redis ZCARD] 태그 개수 조회 실패. results: {}", results);
                return buildEmptyTagCounts();
            }

        } catch (DataAccessException e) {
            log.error("[Redis ZCARD] Pipeline 실행 중 오류 발생", e);
            return buildEmptyTagCounts(); // 에러 발생 시 빈 값 리턴
        }

        // ⭐️ (6) 조회된 결과를 DTO로 매핑
        try {
            Long totalCount = (Long) results.get(0);
            Map<String, Long> byTypeCounts = Map.of(
                TagType.TECH.name(), (Long) results.get(1),
                TagType.DOMAIN.name(), (Long) results.get(2),
                TagType.FEATURE.name(), (Long) results.get(3)
            );

            return TagCountStats.builder()
                .total(totalCount)
                .byType(byTypeCounts)
                .build();

        } catch (Exception e) {
            log.error("[Redis ZCARD] 결과 캐스팅 실패", e);
            return buildEmptyTagCounts();
        }
    }

    /**
     * ⭐️ (7) 조회 실패 시 반환할 빈 DTO
     */
    private TagCountStats buildEmptyTagCounts() {
        return TagCountStats.builder()
            .total(0L)
            .byType(Map.of(
                TagType.TECH.name(), 0L,
                TagType.DOMAIN.name(), 0L,
                TagType.FEATURE.name(), 0L
            ))
            .build();
    }

    @Override
    @Transactional(readOnly = true)
    public TagDetailResponse getTagDetail(UUID tagUuid) {
        String uuidStr = tagUuid.toString();

        // 1. (Redis) 태그 기본 정보 조회 (Cache-Miss 시 RDB 조회)
        List<TagSummaryResponse> tagSummaryResponseList = getTagInfosFromRedis(
            Collections.singletonList(uuidStr),
            Collections.emptyMap() // projectCount는 ZSET에서 다시 조회하므로 빈 맵 전달
        );

        if (tagSummaryResponseList.isEmpty()) {
            // RDB에도 태그가 없는 경우 (Cache-Miss 로직 수행 후에도 비어있음)
            throw new BusinessException(ErrorCode.NOT_FOUND); //
        }
        TagSummaryResponse baseInfo = tagSummaryResponseList.get(0);

        // 2. (Redis) 태그 프로젝트 카운트 조회 (전체 카운트)
        Double projectCountDouble = redisTemplate.opsForZSet()
            .score(ZSET_KEY_ALL, uuidStr);
        Integer projectCount = (projectCountDouble == null) ? 0 : projectCountDouble.intValue();

        // 3. (RDB) 기수별 사용 추이 조회 (QueryDSL)
        List<UsageTrendResponse> usageTrend = tagRepository.findTagUsageTrend(tagUuid);

        // 4. (RDB) 함께 사용된 기술 태그 조회 (QueryDSL)
        List<RelatedTagResponse> relatedTags = tagRepository.findRelatedTags(tagUuid);

        // 5. 응답 DTO 조립
        return TagDetailResponse.builder()
            .tagUuid(tagUuid)
            .tagName(baseInfo.getTagName())
            .tagType(baseInfo.getTagType())
            .description(baseInfo.getDescription())
            .projectCount(projectCount) // 2번 ZSET 결과
            .usageTrend(usageTrend) // 3번 RDB 결과
            .relatedTags(relatedTags) // 4번 RDB 결과
            .build();
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectListByTagResponse getProjectsByTag(UUID tagUuid, Pageable pageable) {
        // 1. 태그가 존재하는지 간단히 확인 (존재하지 않으면 404)
        if (!tagRepository.existsById(tagUuid)) {
            throw new BusinessException(ErrorCode.NOT_FOUND);
        }

        // 2. ProjectRepository의 QueryDSL 메서드 호출
        Page<ProjectForTagResponse> projectPage = projectRepository.findProjectsByTag(tagUuid,
            pageable);

        // 3. Page 객체를 최종 응답 DTO로 변환
        return ProjectListByTagResponse.of(projectPage);
    }

    private List<TagSummaryResponse> getTagInfosFromRedis(List<String> tagUuids,
        Map<String, Integer> projectCounts) {
        List<Object> hashResults;
        try {
            hashResults = redisTemplate.executePipelined((RedisCallback<Object>) connection -> {
                StringRedisConnection stringConn = (StringRedisConnection) connection;
                for (String uuid : tagUuids) {
                    stringConn.hGetAll(HASH_KEY_PREFIX + uuid);
                }
                return null;
            });
        } catch (DataAccessException e) {
            log.error("Redis Pipeline 실행 중 오류 발생", e);
            hashResults = Collections.emptyList();
        }

        List<TagSummaryResponse> tagSummaryResponses = new ArrayList<>();
        List<String> missingUuids = new ArrayList<>(); // Cache Miss가 발생한 UUID 목록

        for (int i = 0; i < hashResults.size(); i++) {
            Map<String, String> hash = (Map<String, String>) hashResults.get(i);
            String uuid = tagUuids.get(i);

            if (hash == null || hash.isEmpty()) {
                missingUuids.add(uuid);
            } else {
                // getTagDetail에서 호출 시 projectCounts가 비어있을 수 있으므로 분기 처리
                Integer count = projectCounts.getOrDefault(uuid, 0);
                tagSummaryResponses.add(buildTagInfoFromHash(uuid, hash, count));
            }
        }

        if (!missingUuids.isEmpty()) {
            log.warn("[Cache Miss] RDB에서 {}개의 태그 정보를 조회합니다.", missingUuids.size());

            List<Tag> foundTags = tagRepository.findByUuidIn(
                missingUuids.stream().map(UUID::fromString).toList()
            );

            for (Tag tag : foundTags) {
                String uuidStr = tag.getUuid().toString();
                Integer count = projectCounts.getOrDefault(uuidStr, 0);
                tagSummaryResponses.add(TagSummaryResponse.fromEntity(tag, count));
                repopulateCache(tag);
            }
        }

        tagSummaryResponses.sort(
            Comparator.comparingInt(info -> tagUuids.indexOf(info.getTagUuid())));

        return tagSummaryResponses;
    }

    private TagSummaryResponse buildTagInfoFromHash(String uuid, Map<String, String> hash,
        Integer count) {
        return TagSummaryResponse.builder()
            .tagUuid(uuid)
            .tagName(hash.get("name"))
            .tagType(hash.get("type"))
            .description(hash.get("description"))
            .projectCount(count)
            .build();
    }

    private void repopulateCache(Tag tag) {
        try {
            String hashKey = HASH_KEY_PREFIX + tag.getUuid().toString();
            Map<String, String> hash = new HashMap<>();
            hash.put("name", tag.getName());
            hash.put("type", tag.getTagType().name()); //
            if (tag.getDescription() != null) { //
                hash.put("description", tag.getDescription());
            }
            redisTemplate.opsForHash().putAll(hashKey, hash);
            log.info("[Cache Repopulate] {} 키 적재 완료", hashKey);
        } catch (DataAccessException e) {
            log.error("[Cache Repopulate] Redis 적재 실패: {}", tag.getUuid(), e);
        }
    }

    /**
     * 프로젝트 태그를 처리합니다. (비동기 이벤트에서 호출) - 태그가 DB에 없으면: AI 서버에 설명 요청 → tags 테이블 insert → project_tags
     * 테이블 insert - 태그가 DB에 있으면: project_tags 테이블 insert만 - Redis 태그 카운트 업데이트
     *
     * @param projectId   프로젝트 UUID
     * @param projectTags 프로젝트 태그 정보 (domain, feature, tech)
     * @param featureTags 기능 태그 정보 (featureId, tags 리스트)
     */
    @Override
    public void processProjectTags(UUID projectId,
        ProjectTagsRequest projectTags,
        List<ProjectFeatureTagsRequest> featureTags) {
        log.info("[Tag Processing] 프로젝트 태그 처리 시작: projectId={}", projectId);

        // 1. TagExtractor로 모든 태그 정보 추출
        ExtractedTagInfo tagInfo = tagExtractor.extractAllTags(projectTags, featureTags);
        Map<String, TagType> allTagDetails = tagInfo.getAllTagDetails().entrySet().stream()
            .collect(HashMap::new,
                (map, entry) -> map.put(entry.getKey().toLowerCase(), entry.getValue()),
                HashMap::putAll);
        Set<String> projectTagNames = tagInfo.getProjectTagNames().stream()
            .map(String::toLowerCase) // 이름을 소문자로
            .collect(Collectors.toSet());

        // 2. DB에서 기존 태그 조회 (모든 태그 이름 사용)
        List<Tag> existingTags = tagRepository.findByNameIn(allTagDetails.keySet());
        Set<String> existingTagNames = existingTags.stream()
            .map(Tag::getName)
            .collect(Collectors.toSet());

        // 3. 신규 태그 이름 추출 (차집합 연산)
        Set<String> newTagNames = new HashSet<>(allTagDetails.keySet());
        newTagNames.removeAll(existingTagNames);

        // 4. 신규 태그만 AI 서버 호출 (트랜잭션 밖)
        Map<String, String> newTagDescriptions = aiServerClient.getTagDescriptions(newTagNames);

        Map<String, String> lowerCaseDescriptions = newTagDescriptions.entrySet().stream()
            .collect(HashMap::new,  // 설명이 없을 때 null 허용을 위해 Hashmap으로 전환
                (map, entry) -> map.put(entry.getKey().toLowerCase(), entry.getValue()),
                HashMap::putAll);

        // 5. 트랜잭션 내에서 DB만 처리
        List<Tag> savedTags = tagSaveService.saveTagsWithTransaction(
            projectId,
            featureTags,
            existingTags,
            lowerCaseDescriptions,
            allTagDetails,
            projectTagNames
        );

        List<Tag> toUpsert = Stream.concat(existingTags.stream(), savedTags.stream())
            .distinct()
            .toList();

        tagCacheRepository.incrementTagCounts(toUpsert);
        // ES에 태그들 upsert
        upsertTagsToEs(toUpsert);

        log.info("[Tag Processing] 프로젝트 태그 처리 완료: projectId={}", projectId);
    }


    private void upsertTagsToEs(List<Tag> tags) {
        if (tags == null || tags.isEmpty()) {
            return;
        }

        List<TagDocument> docs = new ArrayList<>(tags.size());

        for (Tag t : tags) {
            String id = t.getUuid().toString();

            // ZSET 전체 카운트에서 점수 가져오기 (없으면 0)
            Double score = null;
            try {
                score = redisTemplate.opsForZSet().score(ZSET_KEY_ALL, id);
            } catch (DataAccessException e) {
                log.error("[Tag ES] Redis score 조회 실패: {}", id, e);
            }
            int projectCount = (score == null) ? 0 : score.intValue();

            TagDocument doc = TagDocumentMapper.toDocument(t, projectCount);

            docs.add(doc);
        }

        try {
            tagSearchRepository.saveAll(docs); // 필요시 BulkOperations로 교체 가능
            log.info("[Tag ES] {}건 업서트 완료", docs.size());
        } catch (Exception e) {
            log.error("[Tag ES] saveAll 실패: {}건, 예: {}", docs.size(), e.getMessage(), e);
            // 필요 시 재시도 등
        }
    }

}
