package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.AnalysisMatchingPoint;
import com.e102.ssarchive.project.dto.common.Track;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectTag;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ProjectDTO {
    private UUID uuid;
    private String title;
    private String summary;
    private Integer ordinalNum;
    private Track track;
    private Integer similarityScore;
    private List<SimpleTagDTO> tags;
    private List<MatchingPointDTO> matchingPoints;

    public static ProjectDTO fromEntity(Project project, Integer score, List<AnalysisMatchingPoint> points) {
        return ProjectDTO.builder()
            .uuid(project.getUuid())
            .title(project.getTitle())
            .summary(project.getSummary())
            .ordinalNum(project.getOrdinalNum())
            .track(project.getTrack())
            .similarityScore(score)
            .tags(
                project.getProjectTags().stream()
                    .map(ProjectTag::getTag)
                    .map(SimpleTagDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .matchingPoints(
                points.stream()
                    .map(MatchingPointDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .build();
    }
}
