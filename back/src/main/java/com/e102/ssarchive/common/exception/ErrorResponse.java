package com.e102.ssarchive.common.exception;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Map;
import org.springframework.http.HttpStatus;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ErrorResponse(String code, String error, int status, String message,
                            Map<String, String> details) {

    public static ErrorResponse of(ErrorCode errorCode) {
        HttpStatus status = errorCode.getStatus();
        return new ErrorResponse(
            errorCode.getCode(),        // 예: "COMMON_006"
            errorCode.name(),           // 예: "INVALID_ACCESS_TOKEN"
            status.value(),             // 예: 404
            errorCode.getMessage(),     // 예: "요청한 리소스를 찾을 수 없습니다."
            null                        // details는 null
        );
    }

    public static ErrorResponse of(ErrorCode errorCode, Map<String, String> details) {
        HttpStatus status = errorCode.getStatus();
        return new ErrorResponse(
            errorCode.getCode(),        // 예: "COMMON_011"
            errorCode.name(),           // [수정] 예: "VALIDATION_FAILED"
            status.value(),             // 예: 400
            errorCode.getMessage(),     // 예: "유효성 검증에 실패했습니다."
            details
        );
    }
}
