package com.e102.ssarchive.project.repository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Repository;

@Slf4j
@Repository
@RequiredArgsConstructor
public class ProjectCacheRepository {
    private final StringRedisTemplate redisTemplate;

    private static final String PROJECT_LIST_CACHE_KEY = "projects:summary:sorted";
//    private final ObjectMapper objectMapper;
}
