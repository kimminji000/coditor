package com.e102.ssarchive.idea.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class IdeaCreateRequest {
    private String title; // 선택 (없을 시 AI가 생성)

    @NotBlank(message = "아이디어 설명은 필수 항목입니다.")
    private String description;
}
