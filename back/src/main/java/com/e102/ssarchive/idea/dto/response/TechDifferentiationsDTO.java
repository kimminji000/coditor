package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.IdeaTechDifferentiation;
import com.e102.ssarchive.idea.entity.IdeaTechType;
import com.e102.ssarchive.idea.entity.ProjectRef;
import java.util.List;
import java.util.stream.Collectors;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class TechDifferentiationsDTO {
    private List<DescriptionDTO> CORE;
    private List<DescriptionDTO> AI;
    private List<ReferenceProjectDTO> referenceProjects;

    public static TechDifferentiationsDTO fromEntity(List<IdeaTechDifferentiation> diffs, List<ProjectRef> refs) {
        return TechDifferentiationsDTO.builder()
            .CORE(
                diffs.stream()
                    .filter(d -> d.getType() == IdeaTechType.CORE)
                    .map(DescriptionDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .AI(
                diffs.stream()
                    .filter(d -> d.getType() == IdeaTechType.AI)
                    .map(DescriptionDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .referenceProjects(
                refs.stream()
                    .map(ReferenceProjectDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .build();
    }
}
