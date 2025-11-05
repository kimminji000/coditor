package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.Idea;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.Builder;
import lombok.Getter;

/**
 * 아이디어 상세 조회를 위한 DTO (AI 분석 결과 포함)
 */
@Getter
@Builder
public class IdeaDetailResponse {

    private UUID ideaUuid;
    private String title;
    private String description;
    private String aiSummary;
    private LocalDateTime createdAt;
    private List<SimilarProjectDTO> similarProjects;
    private AiAnalysisDTO aiAnalysis;

    public static IdeaDetailResponse fromEntity(Idea idea) {
        return IdeaDetailResponse.builder()
            .ideaUuid(idea.getUuid())
            .title(idea.getTitle())
            .description(idea.getDescription())
            .aiSummary(idea.getAiSummary())
            .createdAt(idea.getCreatedAt())
            .similarProjects(
                idea.getSimilarProjects().stream()
                    .map(SimilarProjectDTO::fromEntity)
                    .collect(Collectors.toList())
            )
            .aiAnalysis(AiAnalysisDTO.fromEntity(idea))
            .build();
    }
}
