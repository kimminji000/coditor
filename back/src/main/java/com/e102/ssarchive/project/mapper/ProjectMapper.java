package com.e102.ssarchive.project.mapper;

import com.e102.ssarchive.project.dto.request.ProjectFeatureRequest;
import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.entity.*;
import org.springframework.stereotype.Component;

import java.util.*;

@Component
public class ProjectMapper {

    // projectInfoDto -> Project entity 변환
    public Project toEntity(ProjectCreateRequest dto) {
        return Project.builder()
                .track(dto.getTrack())
                .title(dto.getTitle())
                .ordinalNum(dto.getOrdinalNum())
                .summary(dto.getSummary())
                .description(dto.getDescription())
                .planningBackground(dto.getPlanningBackground())
                .award(dto.getAward())
                .link(dto.getLink())
                .presentationLink(dto.getPresentationLink())
                .uccLink(dto.getUccLink())
                .viewCount(0)
                .serviceTarget(dto.getTarget())
                .limitation(dto.getLimitation())
                .extensibility(dto.getExtensibility())
                .build();
    }

    public List<ProjectFeature> toFeatureEntities(List<ProjectFeatureRequest> featureDtos, Project project) {
        if (featureDtos == null || featureDtos.isEmpty()) {
            return new ArrayList<>();
        }
        return featureDtos.stream()
                .map(featureDto -> ProjectFeature.builder()
                        .name(featureDto.getName())
                        .description(featureDto.getDescription())
                        .techDescription(featureDto.getTechDescription())
                        .project(project)
                        .build())
                .toList();
    }

    public List<ProjectFeatureTagsRequest> toFeatureTagsDto(List<ProjectFeature> savedFeatures,
                                                            List<ProjectFeatureRequest> originalRequests) {

        if (savedFeatures == null || originalRequests == null || savedFeatures.size() != originalRequests.size()) {
            return new ArrayList<>();
        }

        List<ProjectFeatureTagsRequest> dtoList = new ArrayList<>();
        for(int i = 0; i < savedFeatures.size(); i++) {
            ProjectFeature savedFeature = savedFeatures.get(i);
            ProjectFeatureRequest originalRequest = originalRequests.get(i);

            dtoList.add(new ProjectFeatureTagsRequest(
                    savedFeature.getUuid(),
                    originalRequest.getTechTags()
            ));
        }
        System.out.println("[Mapper Debug] 생성된 FeatureTagsDto 크기: " + dtoList.size());
        return dtoList;
    }

    public List<ProjectCharacteristic> toCharacteristicEntities(List<String> characteristics, Project project) {
        if (characteristics == null || characteristics.isEmpty()) {
            return new ArrayList<>();
        }

        return characteristics.stream()
                .map(charStr -> ProjectCharacteristic.builder()
                        .characteristic(charStr)
                        .project(project)
                        .build())
                .toList();
    }

}
