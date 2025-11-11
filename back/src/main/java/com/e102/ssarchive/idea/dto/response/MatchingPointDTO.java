package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.AnalysisMatchingPoint;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MatchingPointDTO {
    private String pointDescription;

    public static MatchingPointDTO fromEntity(AnalysisMatchingPoint point) {
        return MatchingPointDTO.builder()
            .pointDescription(point.getPointDescription())
            .build();
    }
}
