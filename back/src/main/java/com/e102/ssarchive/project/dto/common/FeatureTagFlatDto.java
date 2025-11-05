package com.e102.ssarchive.project.dto.common;

import java.util.UUID;

public record FeatureTagFlatDto(
        UUID featureId,
        UUID tagUuid,
        String tagName,
        String tagType
) {}
