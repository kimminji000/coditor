package com.e102.ssarchive.tag.dto.response;

import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class RelatedTagResponse {

    private UUID tagUuid;
    private String tagName;
    private Long count; // 함께 사용된 횟수
}