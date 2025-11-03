package com.e102.ssarchive.tag.repository;

import com.e102.ssarchive.tag.entity.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Slf4j
@Repository
@RequiredArgsConstructor
public class TagCacheRepository {

    private final StringRedisTemplate redisTemplate;

    private static final String ZSET_KEY_ALL = "tag:project:count";
    private static final String ZSET_KEY_PREFIX = "tag:project:count:";

    /**
     * 여러 태그의 카운트를 일괄 증가
     */
    public void incrementTagCounts(List<Tag> tags) {
        for (Tag tag : tags) {
            try {
                incrementTagCount(tag);
            } catch (Exception e) {
                log.error("[Redis Count] 태그 카운트 증가 실패 (무시하고 계속): tagName={}", tag.getName(), e);
            }
        }
    }

    /**
     * 단일 태그의 카운트 증가
     */
    private void incrementTagCount(Tag tag) {
        try {
            String tagUuid = tag.getUuid().toString();
            String tagTypeName = tag.getTagType().name();

            // 전체 태그 카운트 증가
            redisTemplate.opsForZSet().incrementScore(ZSET_KEY_ALL, tagUuid, 1);

            // 타입별 태그 카운트 증가
            String zsetKeyByType = ZSET_KEY_PREFIX + tagTypeName;
            redisTemplate.opsForZSet().incrementScore(zsetKeyByType, tagUuid, 1);

            log.debug("[Redis Count] 태그 카운트 증가 완료: name={}, type={}", tag.getName(), tagTypeName);
        } catch (DataAccessException e) {
            log.error("[Redis Count] 태그 카운트 증가 실패: {}", tag.getUuid(), e);
        }
    }
}
