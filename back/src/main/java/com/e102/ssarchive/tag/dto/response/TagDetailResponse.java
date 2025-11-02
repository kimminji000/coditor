package com.e102.ssarchive.tag.dto.response;

import java.util.List;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class TagDetailResponse {

    private UUID tagUuid;
    private String tagName;
    private String tagType;
    private String description;
    private Integer projectCount;
    private List<UsageTrendResponse> usageTrend;
    private List<RelatedTagResponse> relatedTags;
}