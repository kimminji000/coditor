package com.e102.ssarchive.auth.service;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

/**
 * OAuth2 로그인 후 일회용 인증 코드를 관리하는 서비스
 * URL을 통한 토큰 노출을 방지하기 위해 임시 코드를 생성하고 관리합니다.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthCodeService {

    private final Map<String, AuthCodeData> authCodeStore = new ConcurrentHashMap<>();

    @Value("${auth.code.expiration:300}") // 기본값 5분 (300초)
    private int codeExpirationSeconds;

    /**
     * 일회용 인증 코드를 생성하고 사용자 정보와 토큰을 저장합니다.
     *
     * @param userUuid 사용자 UUID
     * @param nickname 사용자 닉네임
     * @param name 사용자 이름
     * @param accessToken 액세스 토큰
     * @return 생성된 인증 코드
     */
    public String generateAuthCode(String userUuid, String nickname, String name, String accessToken) {
        String code = UUID.randomUUID().toString();
        LocalDateTime expiresAt = LocalDateTime.now().plusSeconds(codeExpirationSeconds);

        AuthCodeData data = new AuthCodeData(userUuid, nickname, name, accessToken, expiresAt);
        authCodeStore.put(code, data);

        log.info("Generated auth code for user: {}, expires at: {}", userUuid, expiresAt);
        return code;
    }

    /**
     * 인증 코드를 검증하고 관련 데이터를 반환합니다.
     * 코드는 일회용이므로 사용 후 즉시 삭제됩니다.
     *
     * @param code 인증 코드
     * @return 인증 코드에 연결된 데이터, 유효하지 않으면 null
     */
    public AuthCodeData validateAndConsume(String code) {
        AuthCodeData data = authCodeStore.remove(code);

        if (data == null) {
            log.warn("Invalid or already used auth code: {}", code);
            return null;
        }

        if (data.isExpired()) {
            log.warn("Expired auth code: {}", code);
            return null;
        }

        log.info("Auth code validated and consumed for user: {}", data.getUserUuid());
        return data;
    }

    /**
     * 만료된 인증 코드를 주기적으로 정리합니다..
     */
    @Scheduled(fixedRate = 600000) // 10분마다 실행
    public void cleanupExpiredCodes() {
        LocalDateTime now = LocalDateTime.now();
        int removedCount = 0;

        for (Map.Entry<String, AuthCodeData> entry : authCodeStore.entrySet()) {
            if (entry.getValue().isExpired()) {
                authCodeStore.remove(entry.getKey());
                removedCount++;
            }
        }

        if (removedCount > 0) {
            log.info("Cleaned up {} expired auth codes", removedCount);
        }
    }

    /**
     * 인증 코드와 연결된 데이터를 저장하는 클래스
     */
    @Getter
    public static class AuthCodeData {
        private final String userUuid;
        private final String nickname;
        private final String name;
        private final String accessToken;
        private final LocalDateTime expiresAt;

        public AuthCodeData(String userUuid, String nickname, String name, String accessToken, LocalDateTime expiresAt) {
            this.userUuid = userUuid;
            this.nickname = nickname;
            this.name = name;
            this.accessToken = accessToken;
            this.expiresAt = expiresAt;
        }

        public boolean isExpired() {
            return LocalDateTime.now().isAfter(expiresAt);
        }
    }
}
