package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.IdeaSimilarProject;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class SimilarProjectDTO {
    private ProjectDTO project; // 명세서 구조에 맞게 중첩

    public static SimilarProjectDTO fromEntity(IdeaSimilarProject similarProject) {
        return SimilarProjectDTO.builder()
            .project(ProjectDTO.fromEntity(
                similarProject.getSimilarProject(),
                similarProject.getSimilarityScore(),
                similarProject.getMatchingPoints()
            ))
            .build();
    }
}
