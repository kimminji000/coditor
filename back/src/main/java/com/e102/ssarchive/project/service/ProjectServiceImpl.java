package com.e102.ssarchive.project.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.dto.response.ProjectBookmarkResponse;
import com.e102.ssarchive.project.dto.response.ProjectCreateResponse;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectBookmark;
import com.e102.ssarchive.project.entity.ProjectCharacteristic;
import com.e102.ssarchive.project.entity.ProjectFeature;
import com.e102.ssarchive.project.mapper.ProjectMapper;
import com.e102.ssarchive.project.repository.ProjectBookmarkRepository;
import com.e102.ssarchive.project.repository.ProjectCharacteristicRepository;
import com.e102.ssarchive.project.repository.ProjectFeatureRepository;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.project.event.ProjectTagEvent;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {
    private final ProjectRepository projectRepository;
    private final ProjectFeatureRepository projectFeatureRepository;
    private final ProjectCharacteristicRepository projectCharacteristicRepository;
    private final ProjectBookmarkRepository projectBookmarkRepository;
    private final UserRepository userRepository;

    private final ProjectMapper projectMapper;
    private final ApplicationEventPublisher eventPublisher;


    @Override
    @Transactional
    public ProjectCreateResponse insertProject(ProjectCreateRequest projectCreateRequest) {
        Project project = projectMapper.toEntity(projectCreateRequest);
        projectRepository.save(project);

        List<ProjectFeature> features = projectMapper.toFeatureEntities(projectCreateRequest.getProjectFeatures(), project);
        projectFeatureRepository.saveAll(features);


        List<ProjectCharacteristic> characteristics = projectMapper.toCharacteristicEntities(projectCreateRequest.getCharacteristics(), project);
        projectCharacteristicRepository.saveAll(characteristics);

        List<ProjectFeatureTagsRequest> featureTagList = projectMapper.toFeatureTagsDto(features, projectCreateRequest.getProjectFeatures());
        // Tag 처리를 위한 비동기 이벤트 발행
        eventPublisher.publishEvent(new ProjectTagEvent(project.getUuid(), projectCreateRequest.getTags(), featureTagList));
        return ProjectCreateResponse.fromEntity(project);
    }

    @Override
    public ProjectBookmarkResponse insertProjectBookmark(String projectId, String userId) {
        UUID projectUuid = UUID.fromString(projectId);
        UUID userUuid = UUID.fromString(userId);

        User user = userRepository.findById(userUuid)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));
        Project project = projectRepository.findById(projectUuid)
                        .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT));

        projectBookmarkRepository.findByUserAndProject(user, project)
                .ifPresent(bookmark -> {
                    throw new BusinessException(ErrorCode.ALREADY_EXIST_PROJECT_BOOKMARK);
                });

        ProjectBookmark newBookmark = ProjectBookmark.builder()
                .project(project)
                .user(user)
                .build();
        projectBookmarkRepository.save(newBookmark);

        return ProjectBookmarkResponse.createBookmark(projectUuid);
    }

    @Override
    public ProjectBookmarkResponse deleteProjectBookmark(String projectId, String userId) {
        UUID projectUuid = UUID.fromString(projectId);
        UUID userUuid = UUID.fromString(userId);

        User user = userRepository.findById(userUuid)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));
        Project project = projectRepository.findById(projectUuid)
                .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT));

        ProjectBookmark projectBookmark = projectBookmarkRepository.findByUserAndProject(user, project)
                .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT_BOOKMARK));
        projectBookmarkRepository.delete(projectBookmark);
        return ProjectBookmarkResponse.deleteBookmark(projectUuid);
    }
}
