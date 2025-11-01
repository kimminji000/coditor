package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.project.dto.request.ProjectTagsRequest;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectTag;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.project.repository.ProjectTagRepository;
import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.tag.dto.response.TagInfo;
import com.e102.ssarchive.tag.dto.response.TagListApiResponse;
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
    private final TagRepository tagRepository;
    private final TagCacheRepository tagCacheRepository;
    private final ProjectRepository projectRepository;
    private final ProjectTagRepository projectTagRepository;
    private final AiServerClient aiServerClient;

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

    /**
     * 프로젝트 태그를 처리합니다. (비동기 이벤트에서 호출)
     * - 태그가 DB에 없으면: AI 서버에 설명 요청 → tags 테이블 insert → project_tags 테이블 insert
     * - 태그가 DB에 있으면: project_tags 테이블 insert만
     * - Redis 태그 카운트 업데이트
     *
     * @param projectId 프로젝트 UUID
     * @param tags 태그 정보 (domain, feature, tech)
     */
    @Override
    public void processProjectTags(UUID projectId, ProjectTagsRequest tags) {
        log.info("[Tag Processing] 프로젝트 태그 처리 시작: projectId={}", projectId);

        // 모든 태그 이름 추출
        Map<String, TagType> allTagNamesWithType = extractAllTagNamesWithType(tags);

        // DB에서 기존 태그 조회
        List<Tag> existingTags = tagRepository.findByNameIn(allTagNamesWithType.keySet());
        Set<String> existingTagNames = existingTags.stream()
                .map(Tag::getName)
                .collect(Collectors.toSet());

        // 신규 태그 이름 추출 (차집합 연산)
        Set<String> newTagNames = new HashSet<>(allTagNamesWithType.keySet());
        newTagNames.removeAll(existingTagNames);

        // 신규 태그만 AI 서버 호출
        Map<String, String> newTagDescriptions = aiServerClient.getTagDescriptions(newTagNames);

        // 트랜잭션 내에서 DB만 처리
        List<Tag> savedTags = saveTagsWithTransaction(projectId, allTagNamesWithType, existingTags, newTagDescriptions);

        // 트랜잭션 밖에서 Redis 업데이트
        tagCacheRepository.incrementTagCounts(savedTags);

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
    private List<Tag> saveTagsWithTransaction(UUID projectId, Map<String, TagType> allTagNamesWithType,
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
}
