package com.e102.ssarchive.project.repository;

import java.nio.charset.StandardCharsets;
import java.util.Collection;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.connection.RedisZSetCommands;
import com.e102.ssarchive.project.dto.response.SimilarProjectListResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.connection.StringRedisConnection;
import org.springframework.data.redis.core.RedisCallback;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Repository;

@Slf4j
@Repository
@RequiredArgsConstructor
public class ProjectCacheRepository {
    private final StringRedisTemplate redisTemplate;
    private final ObjectMapper objectMapper;

    private static final String PROJECT_LIST_CACHE_KEY = "projects:summary:sorted";
    private static final String PROJECT_BOOKMARK_COUNT_KEY = "project:bookmark:count";
    private static final String SIMILAR_PROJECT_KEY_PREFIX = "project:similar:%s";
    private static final Duration SIMILAR_PROJECT_TTL = Duration.ofDays(7);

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
    public Long decrementBookCount(String projectUuid) {
        String script =
            "local score = redis.call('ZSCORE', KEYS[1], ARGV[1]) " +
            "if (not score) or (tonumber(score) <= 0) then " +
            "  return 0 " +
            "end " +
            "local newScore = redis.call('ZINCRBY', KEYS[1], -1, ARGV[1]) " +
            "return tonumber(newScore)";

        DefaultRedisScript<Long> redisScript = new DefaultRedisScript<>();
        redisScript.setScriptText(script);
        redisScript.setResultType(Long.class);

        Long result = redisTemplate.execute(
            redisScript,
            Collections.singletonList(PROJECT_BOOKMARK_COUNT_KEY),
            projectUuid
        );

        return (result != null) ? result : 0L;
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

    public Map<UUID, Long> getBookCountsBulk(Collection<UUID> ids) {
        if (ids == null || ids.isEmpty())
            return Collections.emptyMap();

        var keyBytes = PROJECT_BOOKMARK_COUNT_KEY.getBytes(StandardCharsets.UTF_8);
        var members = ids.stream().map(UUID::toString).toList();

        List<Object> res = redisTemplate.executePipelined((RedisCallback<Object>) conn -> {
            RedisZSetCommands z = conn.zSetCommands();
            for (String m : members) {
                z.zScore(keyBytes, m.getBytes(StandardCharsets.UTF_8));
            }
            return null;
        });

        Map<UUID, Long> out = new LinkedHashMap<>();
        int i = 0;
        for (UUID id : ids) {
            Object v = i < res.size() ? res.get(i) : null;
            long cnt = 0L;
            if (v instanceof Double d)
                cnt = d.longValue();
            else if (v != null) {
                try {
                    cnt = Long.parseLong(v.toString());
                } catch (NumberFormatException ignored) {
                }
            }
            out.put(id, cnt);
            i++;
        }
        return out;
    }

//
//    private String getSimilarCacheKey(String projectUuid) {
//        return SIMILAR_PROJECT_KEY_PREFIX + projectUuid;
//    }

    public Optional<SimilarProjectListResponse> findSimilarProjects(String projectUuid) {
        String cacheKey = String.format(SIMILAR_PROJECT_KEY_PREFIX, projectUuid);
        try {
            String jsonResult = redisTemplate.opsForValue().get(cacheKey);
            if (jsonResult == null || jsonResult.isEmpty()) {
                log.info("[Cache Miss] 유사 프로젝트 캐시 없음: {}", projectUuid);
                return Optional.empty();
            }
            SimilarProjectListResponse response = objectMapper.readValue(jsonResult, SimilarProjectListResponse.class);
            return Optional.of(response); // DTO가 담긴 Optional 반환
        } catch (Exception e) {
            log.error("[Cache Read Error] 유사 프로젝트 캐시 읽기 실패: key={}, error={}", cacheKey, e.getMessage());
            return Optional.empty();
        }
    }

    /**
     *  유사 프로젝트 목록을 Redis에 저장 (Cache Write)
     */
    public void saveSimilarProjects(SimilarProjectListResponse response) {
        UUID projectUuid = response.getBaseProjectUuid();
        if (response == null) {
            log.warn("[Cache Write] null 응답은 캐시하지 않음: {}", projectUuid);
            return;
        }

        String cacheKey = String.format(SIMILAR_PROJECT_KEY_PREFIX, projectUuid);
        try {
            String jsonResult = objectMapper.writeValueAsString(response);
            redisTemplate.opsForValue().set(cacheKey, jsonResult, SIMILAR_PROJECT_TTL);
            log.info("[Cache Write] 유사 프로젝트 저장: {} ({}일 TTL)", projectUuid, SIMILAR_PROJECT_TTL.toDays());
        } catch (Exception e) {
            log.error("[Cache Write Error] 유사 프로젝트 캐시 저장 실패: key={}", cacheKey, e);
        }
    }

    public Map<String, Integer> getBookmarkCountsAsMap(List<String> projectUuids) {
        if (projectUuids == null || projectUuids.isEmpty()) {
            return Collections.emptyMap();
        }

        try {
            // Redis Pipeline 실행 (ZSCORE 여러 번 실행)
            List<Object> scores = redisTemplate.executePipelined((RedisCallback<Object>) connection -> {
                StringRedisConnection stringConn = (StringRedisConnection) connection;
                for (String uuid : projectUuids) {
                    stringConn.zScore(PROJECT_BOOKMARK_COUNT_KEY, uuid);
                }
                return null;
            });

            // 결과(List<Double>)를 Map<String, Integer>로 변환
            return java.util.stream.IntStream.range(0, projectUuids.size())
                .filter(i -> scores.get(i) != null) // ZSET에 없는 항목(null)은 제외
                .boxed()
                .collect(Collectors.toMap(
                    projectUuids::get, // Key: Project UUID
                    i -> ((Double) scores.get(i)).intValue() // Value: Score(Count)
                ));

        } catch (Exception e) {
            log.error("[Redis Pipeline] 북마크 일괄 조회 실패", e);
            return Collections.emptyMap();
        }
    }
}
