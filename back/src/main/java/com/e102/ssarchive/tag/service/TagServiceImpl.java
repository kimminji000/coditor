package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.tag.dto.response.RelatedTagResponse;
import com.e102.ssarchive.tag.dto.response.TagDetailResponse;
import com.e102.ssarchive.tag.dto.response.TagListResponse;
import com.e102.ssarchive.tag.dto.response.TagSummaryResponse;
import com.e102.ssarchive.tag.dto.response.UsageTrendResponse;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.entity.TagType;
import com.e102.ssarchive.tag.repository.TagRepository;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.data.domain.Pageable;
import org.springframework.data.redis.connection.StringRedisConnection;
import org.springframework.data.redis.core.RedisCallback;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ZSetOperations.TypedTuple;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class TagServiceImpl implements TagService {

    private final StringRedisTemplate redisTemplate;
    private final TagRepository tagRepository; // Cache Miss 대비 RDB 조회용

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
}