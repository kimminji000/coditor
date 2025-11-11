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

    @JsonProperty("similarPojects") // ⭐️ 명세서의 오타(similarPojects)를 반영할지, 아니면 AI 서버와 협의하여 similarProjects로 할지 확인 필요
    private List<SimilarProjectData> similarProjects;

    private AiAnalysisData aiAnalysis;

    // 1. Idea (기본 정보)
    @Getter
    @NoArgsConstructor
    public static class IdeaData {
        private String title;
        private String description;
        private String aiSummary;
    }

    // 2. SimilarProject (유사 프로젝트)
    @Getter
    @NoArgsConstructor
    public static class SimilarProjectData {
        private UUID projectUuid;
        private Double similarity;
        private List<MatchingPointData> matchingPoints;
    }

    @Getter
    @NoArgsConstructor
    public static class MatchingPointData {
        private String pointDescription;
    }

    // 3. AiAnalysis (AI 종합 분석 - 신규)
    @Getter
    @NoArgsConstructor
    public static class AiAnalysisData {
        private TechDifferentiationsData techDifferentiations;
        private List<ExpansionDirectionData> expansionDirections;
        private List<LimitationData> limitations;
    }

    // 3-1. 기술적 차별점
    @Getter
    @NoArgsConstructor
    public static class TechDifferentiationsData {
        @JsonProperty("CORE")
        private List<DescriptionData> core;
        @JsonProperty("AI")
        private List<DescriptionData> ai;
        private List<ReferenceProjectData> referenceProjects;
    }

    // 3-2. 확장 방향
    @Getter
    @NoArgsConstructor
    public static class ExpansionDirectionData {
        private String name;
        private String description;
        private List<ReferenceProjectData> referenceProjects;
    }

    // 3-3. 한계점
    @Getter
    @NoArgsConstructor
    public static class LimitationData {
        private String limitation;
        private String description;
        private String improvement;
        private List<ReferenceProjectData> referenceProjects;
    }

    // 공용 DTO (설명)
    @Getter
    @NoArgsConstructor
    public static class DescriptionData {
        private String description;
    }

    // 공용 DTO (참고 프로젝트)
    @Getter
    @NoArgsConstructor
    public static class ReferenceProjectData {
        private UUID projectUuid;
    }
}
