package com.e102.ssarchive.tag.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class RelatedTagResponse {

    private String tagUuid;
    private String tagName;
    private Long count; // 함께 사용된 횟수
}