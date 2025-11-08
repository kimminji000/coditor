package com.e102.ssarchive.auth.oauth;

import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Slf4j
@Getter
@Setter
@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;

    @Override
    @Transactional
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        // OAuth2 제공자로부터 사용자 정보 가져오기
        OAuth2User oAuth2User = super.loadUser(userRequest);

        // 어떤 OAuth2 제공자인지 확인 (github, google 등)
        String registrationId = userRequest.getClientRegistration().getRegistrationId();

        log.info("OAuth2 Login - Provider: {}, Attributes: {}", registrationId, oAuth2User.getAttributes());

        // OAuth2UserInfo 객체 생성
        OAuth2UserInfo oAuth2UserInfo = getOAuth2UserInfo(registrationId, oAuth2User.getAttributes());

        // GitHub의 경우 이메일이 null이면 추가 API 호출
        if ("github".equals(registrationId) && oAuth2UserInfo.getEmail() == null) {
            String email = fetchGitHubEmail(userRequest.getAccessToken().getTokenValue());
            if (email != null) {
                // 이메일을 attributes에 추가
                Map<String, Object> modifiableAttributes = new java.util.HashMap<>(oAuth2User.getAttributes());
                modifiableAttributes.put("email", email);
                oAuth2UserInfo = new GitHubOAuth2UserInfo(modifiableAttributes);
            } else {
                // 이메일을 가져오지 못한 경우 login 기반으로 생성
                String login = (String) oAuth2User.getAttributes().get("login");
                Map<String, Object> modifiableAttributes = new java.util.HashMap<>(oAuth2User.getAttributes());
                modifiableAttributes.put("email", login + "@github.user");
                oAuth2UserInfo = new GitHubOAuth2UserInfo(modifiableAttributes);
                log.warn("GitHub email is null, using fallback: {}@github.user", login);
            }
        }

        // 사용자 저장 또는 업데이트
        User user = saveOrUpdate(oAuth2UserInfo);

        // CustomOAuth2User 반환
        return new CustomOAuth2User(
            user.getUuid(),
            user.getEmail(),
            user.getName(),
            oAuth2User.getAttributes()
        );
    }

    private String fetchGitHubEmail(String accessToken) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(accessToken);
            HttpEntity<String> entity = new HttpEntity<>(headers);

            ResponseEntity<List<Map<String, Object>>> response = restTemplate.exchange(
                "https://api.github.com/user/emails",
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<List<Map<String, Object>>>() {}
            );

            if (response.getBody() != null) {
                // primary이고 verified된 이메일 찾기
                for (Map<String, Object> emailData : response.getBody()) {
                    Boolean primary = (Boolean) emailData.get("primary");
                    Boolean verified = (Boolean) emailData.get("verified");
                    if (Boolean.TRUE.equals(primary) && Boolean.TRUE.equals(verified)) {
                        return (String) emailData.get("email");
                    }
                }
                // primary가 없으면 첫 번째 verified 이메일
                for (Map<String, Object> emailData : response.getBody()) {
                    Boolean verified = (Boolean) emailData.get("verified");
                    if (Boolean.TRUE.equals(verified)) {
                        return (String) emailData.get("email");
                    }
                }
            }
        } catch (Exception e) {
            log.error("Failed to fetch GitHub email", e);
        }
        return null;
    }

    private OAuth2UserInfo getOAuth2UserInfo(String registrationId, Map<String, Object> attributes) {
        if ("github".equals(registrationId)) {
            return new GitHubOAuth2UserInfo(attributes);
        }
        // 추가 OAuth2 제공자 지원 가능 (Google, Kakao 등)
        throw new OAuth2AuthenticationException("지원하지 않는 OAuth2 제공자입니다: " + registrationId);
    }

    private User saveOrUpdate(OAuth2UserInfo oAuth2UserInfo) {
        // provider와 providerId로 기존 사용자 찾기
        User user = userRepository.findByProviderAndProviderId(
                oAuth2UserInfo.getProvider(),
                oAuth2UserInfo.getProviderId()
        ).orElse(null);

        if (user == null) {
            // 새 사용자 생성
            log.info("Creating new OAuth2 user: {} ({})", oAuth2UserInfo.getEmail(), oAuth2UserInfo.getProvider());
            user = User.builder()
                    .email(oAuth2UserInfo.getEmail())
                    .name(oAuth2UserInfo.getName())
                    .provider(oAuth2UserInfo.getProvider())
                    .providerId(oAuth2UserInfo.getProviderId())
                    .build();
        } else {
            // 기존 사용자 정보 업데이트 (이름이나 이메일이 변경되었을 수 있음)
            log.info("Updating existing OAuth2 user: {} ({})", oAuth2UserInfo.getEmail(), oAuth2UserInfo.getProvider());
            user.setEmail(oAuth2UserInfo.getEmail());
            user.setName(oAuth2UserInfo.getName());
        }

        return userRepository.save(user);
    }
}
