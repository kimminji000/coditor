package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.dto.request.ProjectTagsRequest;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectTag;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.project.repository.ProjectTagRepository;
import com.e102.ssarchive.search.entity.TagDocument;
import com.e102.ssarchive.search.mapper.TagDocumentMapper;
import com.e102.ssarchive.search.repository.TagSearchRepository;
import com.e102.ssarchive.project.dto.response.ProjectForTagResponse;
import com.e102.ssarchive.project.dto.response.ProjectListByTagResponse;
import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.tag.dto.response.RelatedTagResponse;
import com.e102.ssarchive.tag.dto.response.TagDetailResponse;
import com.e102.ssarchive.tag.dto.response.TagListResponse;
import com.e102.ssarchive.tag.dto.response.TagSummaryResponse;
import com.e102.ssarchive.tag.dto.response.UsageTrendResponse;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.entity.TagType;
import com.e102.ssarchive.tag.repository.TagCacheRepository;
import com.e102.ssarchive.tag.repository.TagRepository;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.redis.connection.StringRedisConnection;
import org.springframework.data.redis.core.RedisCallback;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ZSetOperations.TypedTuple;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.e102.ssarchive.tag.service.TagExtractor.ExtractedTagInfo;



@Slf4j
@Service
@RequiredArgsConstructor
public class TagServiceImpl implements TagService {
    private final ProjectRepository projectRepository;
    private final StringRedisTemplate redisTemplate;
    private final TagRepository tagRepository;
    private final TagCacheRepository tagCacheRepository;
    private final AiServerClient aiServerClient;
    private final TagSearchRepository tagSearchRepository;
    private final TagExtractor tagExtractor;
    private final TagSaveService tagSaveService;

    private static final String ZSET_KEY_ALL = "tag:project:count";
    private static final String ZSET_KEY_PREFIX = "tag:project:count:";
    private static final String HASH_KEY_PREFIX = "tag:info:";

    @Override
    @Transactional(readOnly = true)
    public TagListResponse getTags(TagType tagType, Pageable pageable) {
        String zsetKey = (tagType == null) ? ZSET_KEY_ALL : ZSET_KEY_PREFIX + tagType.name();

        long start = pageable.getOffset();
        long end = start + pageable.getPageSize();

        Set<TypedTuple<String>> zsetResults = redisTemplate.opsForZSet()
                .reverseRangeWithScores(zsetKey, start, end);

        if (zsetResults == null || zsetResults.isEmpty()) {
            return TagListResponse.builder()
                    .content(Collections.emptyList())
                    .hasNext(false)
                    .lastId(start > 0 ? start - 1 : 0)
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

        long lastId = start + tagSummaryResponses.size() - 1;

        return TagListResponse.builder()
                .content(tagSummaryResponses)
                .hasNext(hasNext)
                .lastId(lastId)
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
     * 프로젝트 태그를 처리합니다. (비동기 이벤트에서 호출)
     * - 태그가 DB에 없으면: AI 서버에 설명 요청 → tags 테이블 insert → project_tags 테이블 insert
     * - 태그가 DB에 있으면: project_tags 테이블 insert만
     * - Redis 태그 카운트 업데이트
     *
     * @param projectId 프로젝트 UUID
     * @param tags      태그 정보 (domain, feature, tech)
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
        Map<String, TagType> allTagDetails = tagInfo.getAllTagDetails();
        Set<String> projectTagNames = tagInfo.getProjectTagNames();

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

        // 5. 트랜잭션 내에서 DB만 처리
        List<Tag> savedTags = tagSaveService.saveTagsWithTransaction(
                projectId,
                featureTags,
                existingTags,
                newTagDescriptions,
                allTagDetails,
                projectTagNames
        );

        List<Tag> toUpsert = Stream.concat(existingTags.stream(), savedTags.stream())
            .distinct()
            .toList();

        // ES에 태그들 upsert
        upsertTagsToEs(toUpsert);

        log.info("[Tag Processing] 프로젝트 태그 처리 완료: projectId={}", projectId);
    }

    /**
     * 모든 태그 이름과 타입 추출
     */
    private Map<String, TagType> extractAllTagNamesWithType(ProjectTagsRequest tags) {
        Map<String, TagType> allTags = new HashMap<>();

        // Domain 태그
        if (tags.getDomain() != null) {
            for (String tagName : tags.getDomain()) {
                allTags.put(tagName, TagType.DOMAIN);
            }
        }

        // Feature 태그
        if (tags.getFeature() != null) {
            for (String tagName : tags.getFeature()) {
                allTags.put(tagName, TagType.FEATURE);
            }
        }

        // Tech 태그
        if (tags.getTech() != null) {
            for (List<String> techTags : tags.getTech().values()) {
                if (techTags != null) {
                    for (String tagName : techTags) {
                        allTags.put(tagName, TagType.TECH);
                    }
                }
            }
        }

        return allTags;
    }

    @Transactional
    private List<Tag> saveTagsWithTransaction(UUID projectId,
        Map<String, TagType> allTagNamesWithType,
        List<Tag> existingTags, Map<String, String> newTagDescriptions) {
        // 프로젝트 조회
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new IllegalArgumentException("프로젝트를 찾을 수 없습니다: " + projectId));

        // 기존 태그를 Map으로 변환
        Map<String, Tag> existingTagMap = existingTags.stream()
            .collect(Collectors.toMap(Tag::getName, tag -> tag));

        // 신규 태그 목록 생성 (DB에 없는 것만)
        List<Tag> newTags = new ArrayList<>();
        for (Map.Entry<String, TagType> entry : allTagNamesWithType.entrySet()) {
            String tagName = entry.getKey();
            TagType tagType = entry.getValue();

            if (!existingTagMap.containsKey(tagName)) {
                String description = newTagDescriptions.get(tagName);
                Tag newTag = Tag.builder()
                    .tagType(tagType)
                    .name(tagName)
                    .description(description)
                    .build();
                newTags.add(newTag);
            }
        }

        // 신규 태그 일괄 저장
        if (!newTags.isEmpty()) {
            newTags = tagRepository.saveAll(newTags);
            log.info("[Tag Processing] 신규 태그 일괄 저장 완료: {}개", newTags.size());

            // 신규 태그도 Map에 추가
            for (Tag newTag : newTags) {
                existingTagMap.put(newTag.getName(), newTag);
            }
        }

        // 프로젝트-태그 매핑 일괄 저장
        List<ProjectTag> projectTags = new ArrayList<>();
        List<Tag> savedTags = new ArrayList<>();

        for (String tagName : allTagNamesWithType.keySet()) {
            Tag tag = existingTagMap.get(tagName);

            ProjectTag projectTag = ProjectTag.builder()
                .project(project)
                .tag(tag)
                .build();
            projectTags.add(projectTag);
            savedTags.add(tag);
        }

        // 매핑 일괄 저장 (DB Insert 1번)
        projectTagRepository.saveAll(projectTags);
        log.info("[Tag Processing] 프로젝트-태그 매핑 일괄 저장 완료: {}개", projectTags.size());

        return savedTags;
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
