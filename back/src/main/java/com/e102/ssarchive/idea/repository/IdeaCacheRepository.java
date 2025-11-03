package com.e102.ssarchive.idea.repository;

import com.e102.ssarchive.idea.dto.ai.AiIdeaResponse.SimilarProjectData;
import java.util.Collections;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Repository;

@Slf4j
@Repository
@RequiredArgsConstructor
public class IdeaCacheRepository {

    private final StringRedisTemplate redisTemplate;
    private static final String KEY_PREFIX = "similarProjects:";

    private String getKey(UUID ideaUuid) {
        return KEY_PREFIX + ideaUuid.toString();
    }

    /**
     * AI 서버에서 받은 유사 프로젝트 목록을 Redis List에 RPUSH로 캐시합니다.
     * (기존 캐시가 있다면 삭제 후 새로 저장합니다)
     */
    public void cacheSimilarProjects(UUID ideaUuid, List<SimilarProjectData> similarProjects) {
        String key = getKey(ideaUuid);

        // 기존 캐시 삭제 (수동 refresh)
        redisTemplate.delete(key);

        if (similarProjects == null || similarProjects.isEmpty()) {
            return;
        }

        // Project UUID만 추출하여 RPUSH
        List<String> projectUuids = similarProjects.stream()
            .map(p -> p.getUuid().toString())
            .collect(Collectors.toList());

        try {
            redisTemplate.opsForList().rightPushAll(key, projectUuids);
            log.info("[Redis Cache] 아이디어 {}의 유사 프로젝트 {}개 캐시 완료 (Key: {})", ideaUuid, projectUuids.size(), key);
        } catch (Exception e) {
            log.error("[Redis Cache] 유사 프로젝트 RPUSH 실패: {}", ideaUuid, e);
        }
    }

    /**
     * 아이디어 삭제 시, 연관된 유사 프로젝트 캐시도 함께 삭제합니다.
     */
    public void deleteSimilarProjectsCache(UUID ideaUuid) {
        String key = getKey(ideaUuid);
        try {
            redisTemplate.delete(key);
            log.info("[Redis Cache] 아이디어 {}의 유사 프로젝트 캐시 삭제 완료 (Key: {})", ideaUuid, key);
        } catch (Exception e) {
            log.error("[Redis Cache] 유사 프로젝트 캐시 삭제 실패: {}", ideaUuid, e);
        }
    }

     // 캐시된 유사 프로젝트 UUID 목록을 조회합니다.
    public List<String> getSimilarProjectUuids(UUID ideaUuid) {
        String key = getKey(ideaUuid);
        try {
            // (LRANGE key 0 -1)
            List<String> uuids = redisTemplate.opsForList().range(key, 0, -1);
            return (uuids == null) ? Collections.emptyList() : uuids;
        } catch (Exception e) {
            log.error("[Redis Cache] 유사 프로젝트 UUID 조회 실패: {}", ideaUuid, e);
            return Collections.emptyList();
        }
    }
}
