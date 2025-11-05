package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.Idea;
import java.util.List;
import java.util.stream.Collectors;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AiAnalysisDTO {
    private TechDifferentiationsDTO techDifferentiations;
    private List<ExpansionDirectionDTO> expansionDirections;
    private List<LimitationDTO> limitations;

    public static AiAnalysisDTO fromEntity(Idea idea) {
        return AiAnalysisDTO.builder()
            .techDifferentiations(TechDifferentiationsDTO.fromEntity(
                idea.getTechDifferentiations(),
                idea.getTechReferenceProjects()
            ))
            .expansionDirections(
                idea.getExpansionDirections().stream()
                    .map(ExpansionDirectionDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .limitations(
                idea.getLimitations().stream()
                    .map(LimitationDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .build();
    }
}
