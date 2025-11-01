package com.e102.ssarchive.tag.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class TagDetailResponse {

    private String tagUuid;
    private String tagName;
    private String tagType;
    private String description;
    private Integer projectCount;
    private List<UsageTrendResponse> usageTrend;
    private List<RelatedTagResponse> relatedTechTags;
}