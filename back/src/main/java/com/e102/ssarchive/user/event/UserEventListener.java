package com.e102.ssarchive.user.event;

import com.e102.ssarchive.common.client.AiServerClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class UserEventListener {

  private final AiServerClient aiServerClient;

  @Async // 별도의 스레드풀에서 실행 (Spring 설정에 @EnableAsync 필요)
  @EventListener
  public void handleUserSignedUp(UserSignedUpEvent event) {
    String userUuid = event.userUuid();

    aiServerClient.analyzeNewUser(userUuid)
        .subscribe(
            result -> log.info("AI 서버 신규 사용자 분석 완료: {}", userUuid),
            error -> log.warn("AI 서버 신규 사용자 분석 실패 (무시): {}", userUuid, error)
        );

    aiServerClient.createUserPortFolio(userUuid)
        .subscribe(
            result -> log.info("AI 서버 신규 사용자 포트폴리오 생성 요청 완료: {}", userUuid),
            error -> log.warn("AI 서버 신규 사용자 포트폴리오 생성 요청 실패 (무시) : {}", userUuid, error)
        );
  }
}
