package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.IdeaTechDifferentiation;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DescriptionDTO {
    private String description;

    public static DescriptionDTO fromEntity(IdeaTechDifferentiation diff) {
        return DescriptionDTO.builder().description(diff.getDescription()).build();
    }
}
