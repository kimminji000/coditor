package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.IdeaExpansionDirection;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ExpansionDirectionDTO {
    private UUID uuid;
    private String name;
    private String description;
    private List<ReferenceProjectDTO> referenceProjects;

    public static ExpansionDirectionDTO fromEntity(IdeaExpansionDirection direction) {
        return ExpansionDirectionDTO.builder()
            .uuid(direction.getUuid())
            .name(direction.getName())
            .description(direction.getDescription())
            .referenceProjects(
                direction.getReferenceProjects().stream()
                    .map(ref -> ReferenceProjectDTO.fromEntity(ref.getProject()))
                    .collect(Collectors.toList())
            )
            .build();
    }
}
