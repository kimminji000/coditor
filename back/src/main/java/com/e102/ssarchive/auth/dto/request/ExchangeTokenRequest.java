package com.e102.ssarchive.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "인증 코드를 액세스 토큰으로 교환하는 요청")
public record ExchangeTokenRequest(
    @Schema(description = "일회용 인증 코드", example = "550e8400-e29b-41d4-a716-446655440000")
    @NotBlank(message = "인증 코드는 필수입니다")
    String code
) {
}
