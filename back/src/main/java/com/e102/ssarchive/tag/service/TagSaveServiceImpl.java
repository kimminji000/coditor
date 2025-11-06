package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectFeature;
import com.e102.ssarchive.project.entity.ProjectFeatureTags;
import com.e102.ssarchive.project.entity.ProjectTag;
import com.e102.ssarchive.project.repository.ProjectFeatureRepository;
import com.e102.ssarchive.project.repository.ProjectFeatureTagsRepository;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.project.repository.ProjectTagRepository;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.entity.TagType;
import com.e102.ssarchive.tag.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class TagSaveServiceImpl implements TagSaveService{
    private final ProjectRepository projectRepository;
    private final TagRepository tagRepository;
    private final ProjectTagRepository projectTagRepository;
    private final ProjectFeatureRepository projectFeatureRepository;
    private final ProjectFeatureTagsRepository projectFeatureTagsRepository;

    @Retryable(
        value = { DataIntegrityViolationException.class },
        maxAttempts = 3,
        backoff = @Backoff(delay = 200)
    )
    @Transactional
    public List<Tag> saveTagsWithTransaction(UUID projectId,
                                              List<ProjectFeatureTagsRequest> featureTags,
                                              List<Tag> existingTags,
                                              Map<String, String> newTagDescriptions,
                                              Map<String, TagType> allTagDetails,
                                              Set<String> projectTagNames) {

        // 1. 프로젝트 조회
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT));

        // 2. 기존 태그를 Map으로 변환 (빠른 조회를 위함)
//        Map<String, Tag> existingTagMap = existingTags.stream()
//                .collect(Collectors.toMap(Tag::getName, tag -> tag));
        List<Tag> trulyExistingTags = tagRepository.findByNameIn(allTagDetails.keySet());
        Map<String, Tag> existingTagMap = trulyExistingTags.stream()
            .distinct()
            .collect(Collectors.toMap(Tag::getName, tag -> tag));


        // 3. 신규 태그 목록 생성 (AI가 응답해준 태그만)
        List<Tag> newTags = new ArrayList<>();
        for (Map.Entry<String, String> entry : newTagDescriptions.entrySet()) {
            String tagName = entry.getKey();
            if(!existingTagMap.containsKey(tagName)) {
                Tag newTag = Tag.builder()
                    .tagType(allTagDetails.get(tagName))
                    .name(tagName)
                    .description(entry.getValue())
                    .build();
                newTags.add(newTag);
            }
        }

        // 4. 신규 태그 일괄 저장
        if (!newTags.isEmpty()) {
            List<Tag> savedNewTags = tagRepository.saveAll(newTags);
            log.info("[Tag Processing] 신규 태그 일괄 저장 완료: {}개", savedNewTags.size());
            // [중요] 저장된 새 태그도 전체 맵에 추가 (매핑 시 사용)
            savedNewTags.forEach(tag -> existingTagMap.put(tag.getName(), tag));
        }

        // 5. 프로젝트-태그 매핑 일괄 저장 (projectTagNames 사용)
        List<ProjectTag> projectTagLinks = new ArrayList<>();
        for (String tagName : projectTagNames) {
            Tag tag = existingTagMap.get(tagName); // 이제 이 맵은 모든 태그를 가짐
            if (tag != null) {
                projectTagLinks.add(
                        ProjectTag.builder().project(project).tag(tag).build()
                );
            }
        }
        projectTagRepository.saveAll(projectTagLinks);
        log.info("[Tag Processing] 프로젝트-태그 매핑 일괄 저장 완료: {}개", projectTagLinks.size());

        // 6. [신규] 피처-태그 매핑 (별도 메서드 호출)
        saveFeatureTagsWithTransaction(featureTags, existingTagMap);

        // 7. Redis 업데이트를 위해 전체 태그 목록 반환
        return new ArrayList<>(existingTagMap.values());
    }

    private void saveFeatureTagsWithTransaction(List<ProjectFeatureTagsRequest> featureTags,
                                                Map<String, Tag> existingTagMap) {

        log.info("[Feature-Tag Debug] 시작 - featureTags 크기: {}", featureTags != null ? featureTags.size() : "null");

        List<ProjectFeatureTags> featureTagLinks = new ArrayList<>();
        if (featureTags != null && !featureTags.isEmpty()) {
            // 1. Feature ID 목록 추출
            List<UUID> featureIds = featureTags.stream()
                    .map(ProjectFeatureTagsRequest::getFeatureId).toList();
            log.info("[Feature-Tag Debug] 추출된 Feature ID 개수: {}", featureIds.size());

            // 2. Feature 엔티티 조회
            List<ProjectFeature> features = projectFeatureRepository.findAllById(featureIds);
            log.info("[Feature-Tag Debug] DB에서 조회된 Feature 개수: {}", features.size());

            Map<UUID, ProjectFeature> featureMap = features.stream()
                    .collect(Collectors.toMap(ProjectFeature::getUuid, f -> f));

            // 3. 각 요청 처리
            for (ProjectFeatureTagsRequest req : featureTags) {
                log.debug("[Feature-Tag Debug] 처리중 - FeatureId: {}, TechTags: {}",
                    req.getFeatureId(), req.getTechTags());

                ProjectFeature feature = featureMap.get(req.getFeatureId());
                if(feature == null) {
                    log.warn("[Feature-Tag Debug] Feature를 찾을 수 없음: {}", req.getFeatureId());
                    continue;
                }
                if(req.getTechTags() == null || req.getTechTags().isEmpty()) {
                    log.warn("[Feature-Tag Debug] TechTags가 null 또는 비어있음: FeatureId={}", req.getFeatureId());
                    continue;
                }

                for (String tagName : req.getTechTags()) {
                    Tag tag = existingTagMap.get(tagName);
                    if(tag == null) {
                        log.warn("[Feature-Tag Debug] Tag를 찾을 수 없음: tagName={}", tagName);
                        continue;
                    }

                    ProjectFeatureTags link = ProjectFeatureTags.builder()
                            .feature(feature)
                            .tag(tag)
                            .build();
                    featureTagLinks.add(link);
                    log.debug("[Feature-Tag Debug] 매핑 추가: feature={}, tag={}",
                        feature.getName(), tag.getName());
                }
            }
        }

        log.info("[Feature-Tag Debug] 저장 전 featureTagLinks 크기: {}", featureTagLinks.size());
        if (!featureTagLinks.isEmpty()) {
            List<ProjectFeatureTags> saved = projectFeatureTagsRepository.saveAll(featureTagLinks);
            log.info("[Feature-Tag Debug] 실제 저장된 개수: {}", saved.size());
        } else {
            log.warn("[Feature-Tag Debug] 저장할 feature-tag 매핑이 없습니다!");
        }
    }
}
