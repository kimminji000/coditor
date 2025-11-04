package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.Idea;
import java.util.List;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class IdeaDetailResponse {
    private UUID ideaUuid;
    private String title;
    private String description;
    private List<UUID> similarProjectUuids; // 유사 프로젝트 UUID 목록
    private Object feedback; // TODO: 피드백 기능 구현 시 DTO로 대체

    public static IdeaDetailResponse of(Idea idea, List<UUID> similarProjectUuids) {
        return IdeaDetailResponse.builder()
            .ideaUuid(idea.getUuid())
            .title(idea.getTitle())
            .description(idea.getDescription())
            .similarProjectUuids(similarProjectUuids)
            .feedback(null) // 피드백 미구현 상태 (감안)
            .build();
    }
}
