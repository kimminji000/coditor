package com.e102.ssarchive.project.repository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Repository;

import java.util.Collections;

@Slf4j
@Repository
@RequiredArgsConstructor
public class ProjectCacheRepository {
    private final StringRedisTemplate redisTemplate;

    private static final String PROJECT_LIST_CACHE_KEY = "projects:summary:sorted";
    private static final String PROJECT_BOOKMARK_COUNT_KEY = "project:bookmark:count";

    // 프로젝트 추가
    public void addOrUpdateProject(String projectUuid) {
        redisTemplate.opsForZSet().add( PROJECT_BOOKMARK_COUNT_KEY, projectUuid, 0);
    }

    // 카운트 1 증가
    public Double incrementBookCount(String projectUuid) {
        return redisTemplate.opsForZSet().incrementScore(
                PROJECT_BOOKMARK_COUNT_KEY,
                projectUuid,
                1.0
        );
    }

    // 카운트 1 감소
    public Double decrementBookCount(String projectUuid) {
        // Lua Script로 카운트가 0 미만으로 내려가지 않도록 1 감소
        String script =
                "local score = redis.call('ZSCORE', KEYS[1], ARGV[1]) " +
                        "if score == false or tonumber(score) <= 0 then " +
                        "    return 0 " +
                        "end " +
                        "return redis.call('ZINCRBY', KEYS[1], -1.0, ARGV[1])";

        DefaultRedisScript<Double> redisScript = new DefaultRedisScript<>();
        redisScript.setScriptText(script);
        redisScript.setResultType(Double.class);

        Double result = redisTemplate.execute(
                redisScript,
                Collections.singletonList(PROJECT_BOOKMARK_COUNT_KEY), // KEYS[1]
                projectUuid // ARGV[1]
        );

        return (result != null) ? result : 0.0;
    }

    // 프로젝트의 현재 북마크 수 조회
    public Double getBookCount(String projectUuid) {
        return redisTemplate.opsForZSet().score(
                PROJECT_BOOKMARK_COUNT_KEY,
                projectUuid
        );
    }

    //특정 프로젝트를 SortedSet에서 삭제
    public void removeProject(String projectUuid) {
        redisTemplate.opsForZSet().remove(
                PROJECT_BOOKMARK_COUNT_KEY,
                projectUuid
        );
    }

//    private final ObjectMapper objectMapper;
}
