package com.e102.ssarchive.idea.dto.ai;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class AiIdeaResponse {

    private IdeaData idea;
    @JsonProperty("similar_projects")
    private List<SimilarProjectData> similarProjects;
    private Object feedback; // 미정이므로 Object 타입으로 처리

    @Getter
    @NoArgsConstructor
    public static class IdeaData {
        private String title;
        private String description;
    }

    @Getter
    @NoArgsConstructor
    public static class SimilarProjectData {
        private UUID uuid;
        private String name;
        private Double similarity;
    }
}
