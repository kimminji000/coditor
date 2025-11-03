package com.e102.ssarchive.common.exception;

import io.swagger.v3.oas.annotations.Hidden;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.http.converter.HttpMessageNotReadableException;

@Slf4j
@RestControllerAdvice
@Hidden
public class GlobalExceptionHandler {

    /* 1) 비즈니스 예외 */
    @ExceptionHandler(BusinessException.class)
    protected ResponseEntity<ErrorResponse> handleBusinessException(BusinessException e) {
        ErrorCode errorCode = e.getErrorCode();
        ErrorResponse errorResponse = ErrorResponse.of(errorCode);

        log.warn("Business Exception Occurred: Code={}, Message={}", errorCode.getCode(),
            errorCode.getMessage());
        return ResponseEntity.status(errorResponse.status()).body(errorResponse);
    }

    /* 2) 권한 위반 */
    @ExceptionHandler(AccessDeniedException.class)
    protected ResponseEntity<ErrorResponse> handleAccessDeniedException(AccessDeniedException e) {
        ErrorCode errorCode = ErrorCode.FORBIDDEN;
        ErrorResponse errorResponse = ErrorResponse.of(errorCode);

        return ResponseEntity.status(errorResponse.status()).body(errorResponse);
    }

    /* 3) @Valid / @Validated 바인딩 오류 */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    protected ResponseEntity<ErrorResponse> handleValidationException(
        MethodArgumentNotValidException e) {

        Map<String, String> details = e.getBindingResult().getFieldErrors().stream()
            .collect(Collectors.toMap(FieldError::getField, FieldError::getDefaultMessage));
        ErrorResponse errorResponse = ErrorResponse.of(ErrorCode.VALIDATION_FAILED, details);

        log.warn("Validation failed: {}", details);
        return ResponseEntity.status(errorResponse.status()).body(errorResponse);
    }

    /* 4) 파라미터 제약 조건(@Size 등) 위반 */
    @ExceptionHandler(ConstraintViolationException.class)
    protected ResponseEntity<ErrorResponse> handleConstraintViolation(
        ConstraintViolationException e) {

        Map<String, String> details = e.getConstraintViolations().stream()
            .collect(Collectors.toMap(
                violation -> violation.getPropertyPath().toString(),
                ConstraintViolation::getMessage
            ));
        ErrorResponse errorResponse = ErrorResponse.of(ErrorCode.VALIDATION_FAILED, details);

        log.warn("Constraint validation failed: {}", details);
        return ResponseEntity.status(errorResponse.status()).body(errorResponse);
    }

    /* 5) JSON 파싱 오류 */
    @ExceptionHandler(HttpMessageNotReadableException.class)
    protected ResponseEntity<ErrorResponse> handleHttpMessageNotReadable(
        HttpMessageNotReadableException e) {

        // 원인이 BusinessException인지 확인
        Throwable cause = e.getCause();
        if (cause != null && cause.getCause() instanceof BusinessException) {
            // @JsonCreator에서 던진 BusinessException을 그대로 처리
            BusinessException businessException = (BusinessException) cause.getCause();
            return handleBusinessException(businessException);
        }

        // 그 외의 JSON 파싱 오류는 BAD_REQUEST로 처리
        BusinessException businessException = new BusinessException(ErrorCode.BAD_REQUEST);
        return handleBusinessException(businessException);
    }

    /* 6) 그밖의 모든 예외 */
    @ExceptionHandler(Exception.class)
    protected ResponseEntity<ErrorResponse> handleException(Exception e) {
        ErrorResponse errorResponse = ErrorResponse.of(ErrorCode.INTERNAL_SERVER_ERROR);

        log.error("Unhandled exception", e);
        return ResponseEntity.status(errorResponse.status()).body(errorResponse);
    }
}
