package com.e102.ssarchive.project.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ProjectFeatureTagsRequest {
    private UUID featureId;
    private List<String> techTags;
}
