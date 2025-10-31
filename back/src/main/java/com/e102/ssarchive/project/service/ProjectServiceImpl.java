package com.e102.ssarchive.project.service;

import com.e102.ssarchive.project.dto.request.ProjectInfoDto;
import com.e102.ssarchive.project.dto.response.InsertProjectResponse;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectCharacteristic;
import com.e102.ssarchive.project.entity.ProjectFeature;
import com.e102.ssarchive.project.mapper.ProjectMapper;
import com.e102.ssarchive.project.repository.ProjectCharacteristicRepository;
import com.e102.ssarchive.project.repository.ProjectFeatureRepository;
import com.e102.ssarchive.project.repository.ProjectRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {
    private final ProjectRepository projectRepository;
    private final ProjectFeatureRepository projectFeatureRepository;
    private final ProjectCharacteristicRepository projectCharacteristicRepository;

    private final ProjectMapper projectMapper;

    private final StringRedisTemplate redisTemplate;

    @Override
    @Transactional
    public InsertProjectResponse insertProject(ProjectInfoDto projectInfoDto) {
        Project project = projectMapper.toEntity(projectInfoDto);
        projectRepository.save(project);

        List<ProjectFeature> features = projectMapper.toFeatureEntities(projectInfoDto.getProjectFeatures(), project);
        projectFeatureRepository.saveAll(features);

        List<ProjectCharacteristic> characteristics = projectMapper.toCharacteristicEntities(projectInfoDto.getCharacter(), project);
        projectCharacteristicRepository.saveAll(characteristics);

        // TODO: redis 프로젝트 목록에 캐시

        // TODO: Tag 처리를 위한 비동기 이벤트 발행

        return InsertProjectResponse.fromEntity(project);
    }
}
