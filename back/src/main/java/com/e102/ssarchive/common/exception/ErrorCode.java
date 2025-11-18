package com.e102.ssarchive.common.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

  // COMMON
  BAD_REQUEST("COMMON_001", HttpStatus.BAD_REQUEST, "잘못된 요청 형식 (필드 누락, 타입 불일치 등)"),
  INVALID_TOKEN("COMMON_002", HttpStatus.UNAUTHORIZED, "토큰을 찾을 수 없거나 형식이 잘못 됨"),
  INVALID_ACCESS_TOKEN("COMMON_003", HttpStatus.UNAUTHORIZED, "유효하지 않은 액세스 토큰을 사용한 경우"),
  INVALID_REFRESH_TOKEN("COMMON_004", HttpStatus.UNAUTHORIZED, "유효하지 않은 리프레시 토큰을 사용한 경우"),
  FORBIDDEN("COMMON_005", HttpStatus.FORBIDDEN, "권한이 없어 요청이 거부됨"),
  NOT_FOUND("COMMON_006", HttpStatus.NOT_FOUND, "요청한 리소스를 찾ul 수 없음"),
  METHOD_NOT_ALLOWED("COMMON_007", HttpStatus.METHOD_NOT_ALLOWED, "지원하지 않는 HTTP 메서드로 요청함"),
  CONFLICT("COMMON_008", HttpStatus.CONFLICT, "이미 존재하는 데이터"),
  INTERNAL_SERVER_ERROR("COMMON_009", HttpStatus.INTERNAL_SERVER_ERROR, "서버 내부 오류"),
  SERVICE_UNAVAILABLE("COMMON_010", HttpStatus.SERVICE_UNAVAILABLE, "서버가 일시적으로 요청을 처리할 수 없음"),
  VALIDATION_FAILED("COMMON_011", HttpStatus.BAD_REQUEST, "유효성 검증에 실패했습니다."),
  INVALID_INPUT_UUID("COMMON_012", HttpStatus.BAD_REQUEST, "유효하지 않는 UUID 문자열"),
  INVALID_TIMESTAMP("COMMON_013", HttpStatus.BAD_REQUEST, "유효하지 않은 timestamp"),
  JSON_PROCESSING_FAILED("COMMON_014", HttpStatus.INTERNAL_SERVER_ERROR, "메시지 직렬화 실패"),

  // AUTH
  INVALID_SIGNIN("AUTH_001", HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 일치하지 않습니다."),
  INVALID_AUTH_CODE("AUTH_002", HttpStatus.UNAUTHORIZED, "유효하지 않거나 만료된 인증 코드입니다."),

  // WebClient (External API Call)
  WEBCLIENT_CLIENT_ERROR("WEBCLIENT_001", HttpStatus.BAD_REQUEST, "외부 API 호출 중 클라이언트 오류 (4xx)"),
  WEBCLIENT_SERVER_ERROR("WEBCLIENT_002", HttpStatus.SERVICE_UNAVAILABLE,
      "외부 API 호출 중 서버 오류 (5xx)"),
  AI_EMPTY_RESPONSE("WEBCLIENT_003", HttpStatus.INTERNAL_SERVER_ERROR, "AI 서버 응답이 null"),

  // PROJECT
  BAD_REQUEST_AWARD_TYPE("PROJECT_001", HttpStatus.BAD_REQUEST, "존재하지 않는 AWARD 타입"),
  BAD_REQUEST_TRACK_TYPE("PROJECT_002", HttpStatus.BAD_REQUEST, "존재하지 않는 TRACK 타입"),
  NOT_FOUND_PROJECT("PROJECT_003", HttpStatus.NOT_FOUND, "존재하지 않는 프로젝트"),
  NOT_FOUND_PROJECT_BOOKMARK("PROJECT_004", HttpStatus.NOT_FOUND, "존재하지 않는 프로젝트 북마크"),
  ALREADY_EXIST_PROJECT_BOOKMARK("PROJECT_005", HttpStatus.CONFLICT, "이미 북마크 표시 완료"),
  // USER
  USER_NOT_FOUND("USER_001", HttpStatus.NOT_FOUND, "사용자를 찾을 수 없습니다."),

  // IDEA
  IDEA_NOT_FOUND("IDEA_001", HttpStatus.NOT_FOUND, "아이디어를 찾을 수 없습니다."),

  // GITHUB
  GITHUB_INVALID_TOKEN("GITHUB_001", HttpStatus.UNAUTHORIZED, "GitHub 토큰이 유효하지 않습니다."),
  GITHUB_FORBIDDEN("GITHUB_002", HttpStatus.FORBIDDEN, "GitHub 리소스에 접근할 권한이 없습니다."),
  GITHUB_REPO_NOT_FOUND("GITHUB_003", HttpStatus.NOT_FOUND, "GitHub 레포지토리를 찾을 수 없습니다."),

  // MY PROJECT
  NOT_FOUND_MY_PROJECT("MY_PROJECT_001", HttpStatus.NOT_FOUND, "존재하지 않는 사용자 프로젝트");
  private final String code;
  private final HttpStatus status;
  private final String message;
}
