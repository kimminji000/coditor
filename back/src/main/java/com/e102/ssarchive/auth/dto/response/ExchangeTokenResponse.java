package com.e102.ssarchive.auth.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "토큰 교환 응답")
public record ExchangeTokenResponse(
    @Schema(description = "액세스 토큰", example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
    String accessToken,

    @Schema(description = "사용자 UUID", example = "550e8400-e29b-41d4-a716-446655440000")
    String userUuid,

    @Schema(description = "사용자 닉네임", example = "developer123")
    String nickname,

    @Schema(description = "사용자 이름", example = "홍길동")
    String name
) {
}
