package com.e102.ssarchive.common.exception;


import com.e102.ssarchive.project.event.ProjectTagEvent;
import java.lang.reflect.Method;
import java.util.UUID;
import lombok.extern.slf4j.Slf4j;
import org.springframework.aop.interceptor.AsyncUncaughtExceptionHandler;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class CustomAsyncExceptionHandler implements AsyncUncaughtExceptionHandler {

  // ... (기존 생성자 및 의존성) ...
  public CustomAsyncExceptionHandler() {}

  @Override
  public void handleUncaughtException(Throwable ex, Method method, Object... params) {
    log.error("[Async Exception] 메소드 '{}' 실행 중 오류 발생", method.getName(), ex);

    if ("handleProjectTagEvent".equals(method.getName())) {
      if (params.length > 0 && params[0] instanceof ProjectTagEvent event) {
        UUID projectId = event.getProjectId();
        log.error("[Async Exception] 태그 처리 최종 실패: projectId={}", projectId);

        // (필요시 알림 또는 실패 이벤트 발행 로직)

      } else {
        log.error("[Async Exception] handleProjectTagEvent에서 알 수 없는 파라미터로 실패");
      }
    }
  }
}