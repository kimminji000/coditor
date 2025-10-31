package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.tag.dto.response.TagInfo;
import com.e102.ssarchive.tag.dto.response.TagListApiResponse;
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
import org.springframework.data.redis.core.RedisCallback;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ZSetOperations.TypedTuple;
import org.springframework.data.redis.connection.StringRedisConnection;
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
    public TagListApiResponse getTags(TagType tagType, Pageable pageable) {

        String zsetKey = (tagType == null) ? ZSET_KEY_ALL : ZSET_KEY_PREFIX + tagType.name();

        long start = pageable.getOffset();
        long end = start + pageable.getPageSize();

        Set<TypedTuple<String>> zsetResults = redisTemplate.opsForZSet()
            .reverseRangeWithScores(zsetKey, start, end);

        if (zsetResults == null || zsetResults.isEmpty()) {
            return TagListApiResponse.builder()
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

        List<TagInfo> tagInfos = getTagInfosFromRedis(tagUuids, projectCounts);

        long lastId = start + tagInfos.size() - 1;

        return TagListApiResponse.builder()
            .content(tagInfos)
            .hasNext(hasNext)
            .lastId(lastId)
            .build();
    }

    private List<TagInfo> getTagInfosFromRedis(List<String> tagUuids,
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

        List<TagInfo> tagInfos = new ArrayList<>();
        List<String> missingUuids = new ArrayList<>(); // Cache Miss가 발생한 UUID 목록

        for (int i = 0; i < hashResults.size(); i++) {
            Map<String, String> hash = (Map<String, String>) hashResults.get(i);
            String uuid = tagUuids.get(i);

            if (hash == null || hash.isEmpty()) {
                missingUuids.add(uuid);
            } else {
                tagInfos.add(buildTagInfoFromHash(uuid, hash, projectCounts.get(uuid)));
            }
        }

        if (!missingUuids.isEmpty()) {
            log.warn("[Cache Miss] RDB에서 {}개의 태그 정보를 조회합니다.", missingUuids.size());

            List<Tag> foundTags = tagRepository.findByUuidIn(
                missingUuids.stream().map(UUID::fromString).toList()
            );

            for (Tag tag : foundTags) {
                String uuid = tag.getUuid().toString();
                tagInfos.add(TagInfo.fromEntity(tag, projectCounts.get(uuid)));
                repopulateCache(tag);
            }
        }

        tagInfos.sort(Comparator.comparingInt(info -> tagUuids.indexOf(info.getTagUuid())));

        return tagInfos;
    }

    private TagInfo buildTagInfoFromHash(String uuid, Map<String, String> hash, Integer count) {
        return TagInfo.builder()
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
            hash.put("type", tag.getTagType().name());
            if (tag.getDescription() != null) {
                hash.put("description", tag.getDescription());
            }
            redisTemplate.opsForHash().putAll(hashKey, hash);
            log.info("[Cache Repopulate] {} 키 적재 완료", hashKey);
        } catch (DataAccessException e) {
            log.error("[Cache Repopulate] Redis 적재 실패: {}", tag.getUuid(), e);
        }
    }
}
