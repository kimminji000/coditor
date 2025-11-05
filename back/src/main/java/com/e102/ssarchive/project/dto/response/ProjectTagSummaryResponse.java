package com.e102.ssarchive.project.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectTagSummaryResponse {

    private UUID tagUuid;
    private String tagName;
    private String tagType;

}
