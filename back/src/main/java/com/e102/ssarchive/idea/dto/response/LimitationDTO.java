package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.IdeaLimitation;
import java.util.List;
import java.util.stream.Collectors;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class LimitationDTO {
    private String limitation;
    private String description;
    private String improvement;
    private List<ReferenceProjectDTO> referenceProjects;

    public static LimitationDTO fromEntity(IdeaLimitation limitation) {
        return LimitationDTO.builder()
            .limitation(limitation.getLimitation())
            .description(limitation.getDescription())
            .improvement(limitation.getImprovement())
            .referenceProjects(
                limitation.getReferenceProjects().stream()
                    .map(ref -> ReferenceProjectDTO.fromEntity(ref.getProject()))
                    .collect(Collectors.toList())
            )
            .build();
    }
}
