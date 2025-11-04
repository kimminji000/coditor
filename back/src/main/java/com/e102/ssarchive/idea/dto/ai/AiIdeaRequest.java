package com.e102.ssarchive.idea.dto.ai;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AiIdeaRequest {
    private String title;
    private String description;
}
