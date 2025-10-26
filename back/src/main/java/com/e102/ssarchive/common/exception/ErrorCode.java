package com.e102.ssarchive.common.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

    /* Global Exception Handler에서 사용되는 코드 */
    INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "서버 내부 오류가 발생했습니다."),
    VALIDATION_FAILED(HttpStatus.BAD_REQUEST, "유효성 검증에 실패했습니다."),
    PERMISSION_DENIED(HttpStatus.FORBIDDEN, "접근 권한이 없습니다."),

    // COMMON
    COMMON_001(HttpStatus.BAD_REQUEST, "잘못된 요청 형식입니다. (필드 누락, 타입 불일치 등)"),
    COMMON_002(HttpStatus.UNAUTHORIZED, "토큰을 찾을 수 없거나 형식이 잘못되었습니다."),
    COMMON_003(HttpStatus.UNAUTHORIZED, "유효하지 않은 액세스 토큰입니다."),
    COMMON_004(HttpStatus.UNAUTHORIZED, "유효하지 않은 리프레시 토큰입니다."),
    COMMON_005(HttpStatus.FORBIDDEN, "권한이 없어 요청이 거부되었습니다."),
    COMMON_006(HttpStatus.NOT_FOUND, "요청한 리소스를 찾을 수 없습니다."),
    COMMON_007(HttpStatus.METHOD_NOT_ALLOWED, "지원하지 않는 HTTP 메서드입니다."),
    COMMON_008(HttpStatus.CONFLICT, "이미 존재하는 데이터입니다."),
    COMMON_009(HttpStatus.INTERNAL_SERVER_ERROR, "서버 내부 오류입니다."),
    COMMON_010(HttpStatus.SERVICE_UNAVAILABLE, "서버가 일시적으로 요청을 처리할 수 없습니다."),

    // AUTH
    INVALID_SIGNIN(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 일치하지 않습니다."),
    INVALID_REFRESH_TOKEN(HttpStatus.UNAUTHORIZED, "유효하지 않은 리프레시 토큰입니다.");

    private final HttpStatus status;
    private final String message;
}