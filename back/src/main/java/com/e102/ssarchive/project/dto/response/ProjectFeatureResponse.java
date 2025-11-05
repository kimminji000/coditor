package com.e102.ssarchive.project.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectFeatureResponse {
    private UUID featureId;
    private String name;
    private String description;
    private List<ProjectTagSummaryResponse> techTags;
    private String techDescription;
}
