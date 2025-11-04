package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.dto.ai.AiIdeaResponse;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class IdeaCreateResponse {
    private UUID ideaUuid; // 우리 DB에 저장된 아이디어의 UUID
    private AiIdeaResponse aiResponse; // AI 서버가 반환한 전체 응답
}
