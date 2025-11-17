package com.e102.ssarchive.auth.oauth;

import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

  private final UserRepository userRepository;
  private final AiServerClient aiServerClient;

  @Override
  @Transactional
  public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
    // OAuth2 제공자로부터 사용자 정보 가져오기
    OAuth2User oAuth2User = super.loadUser(userRequest);

    // 어떤 OAuth2 제공자인지 확인 (github, google 등)
    String registrationId = userRequest.getClientRegistration().getRegistrationId();

    log.info("OAuth2 Login - Provider: {}, Attributes: {}", registrationId,
        oAuth2User.getAttributes());

    // OAuth2UserInfo 객체 생성
    OAuth2UserInfo oAuth2UserInfo = getOAuth2UserInfo(registrationId, oAuth2User.getAttributes());

    // 사용자 저장 또는 업데이트
    User user = saveOrUpdate(oAuth2UserInfo);

    // CustomOAuth2User 반환
    return new CustomOAuth2User(
        user.getUuid(),
        user.getNickname(),
        user.getName(),
        oAuth2User.getAttributes()
    );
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
      log.info("OAuth2 사용자 신규 생성: {} ({})", oAuth2UserInfo.getNickname(),
          oAuth2UserInfo.getProvider());
      user = User.builder()
          .nickname(oAuth2UserInfo.getNickname())
          .name(oAuth2UserInfo.getName())
          .provider(oAuth2UserInfo.getProvider())
          .providerId(oAuth2UserInfo.getProviderId())
          .build();
      user = userRepository.save(user);

      // AI 서버로 신규 사용자 분석 요청 (비동기, 논블로킹)
      String userUuid = user.getUuid().toString();
      aiServerClient.analyzeNewUser(userUuid)
          .subscribe(
              result -> log.info("AI 서버 신규 사용자 분석 완료: {}", userUuid),
              error -> log.warn("AI 서버 신규 사용자 분석 실패 (무시): {}", userUuid, error)
          );

    } else {
      // 기존 사용자 정보 업데이트 (이름이나 닉네임이 변경되었을 수 있음)
      log.info("OAuth2 기존 사용자 업데이트: {} ({})", oAuth2UserInfo.getNickname(),
          oAuth2UserInfo.getProvider());
      user.setNickname(oAuth2UserInfo.getNickname());
      user.setName(oAuth2UserInfo.getName());
      user = userRepository.save(user);

    }

    return user;
  }
}
