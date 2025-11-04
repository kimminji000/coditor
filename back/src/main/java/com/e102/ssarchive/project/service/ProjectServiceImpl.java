package com.e102.ssarchive.project.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.dto.response.ProjectCreateResponse;
import com.e102.ssarchive.project.dto.response.ProjectDetailResponse;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectCharacteristic;
import com.e102.ssarchive.project.entity.ProjectFeature;
import com.e102.ssarchive.project.mapper.ProjectMapper;
import com.e102.ssarchive.project.repository.ProjectCharacteristicRepository;
import com.e102.ssarchive.project.repository.ProjectFeatureRepository;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.project.event.ProjectTagEvent;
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
    public ProjectDetailResponse findProjectById(String projectId) {
        UUID projectUuid = UUID.fromString(projectId);

        return projectRepository.findProjectDetailByUuid(projectUuid)
                .orElseThrow(() -> {
                    return new BusinessException(ErrorCode.NOT_FOUND_PROJECT);
                });
    }
}
