package com.e102.ssarchive.common.config;

import com.e102.ssarchive.auth.oauth.CustomOAuth2User;
import com.e102.ssarchive.auth.oauth.CustomOAuth2UserService;
import com.e102.ssarchive.auth.service.AuthCodeService;
import com.e102.ssarchive.common.config.cors.CorsProperties;
import com.e102.ssarchive.common.util.AesUtil;
import com.e102.ssarchive.common.util.CookieUtil;
import com.e102.ssarchive.common.util.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.concurrent.TimeUnit;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Slf4j
@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final CorsProperties corsProperties;
    private final CustomOAuth2UserService customOAuth2UserService;
    private final JwtUtil jwtUtil;
    private final AesUtil aesUtil;
    private final StringRedisTemplate redisTemplate;
    private final AuthCodeService authCodeService;

    private final OAuth2AuthorizedClientService authorizedClientService;

    @Value("${client.origin}")
    private String clientOrigin;

    @Value("${jwt.refresh-token-expiration}")
    private int refreshTokenExpiration;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // Swagger에서 POST/PUT도 테스트하려면 필수
            .cors(Customizer.withDefaults())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    "/v3/api-docs/**",
                    "/swagger-ui/**",
                    "/swagger-ui.html",
                    "/actuator/**",
                    "/api/actuator/**",
                    "/user/signup",
                    "/auth/**",
                    "/**"
                ).permitAll()
                .anyRequest().authenticated()
            )
            .oauth2Login(oauth -> oauth
                .userInfoEndpoint(ui -> ui.userService(customOAuth2UserService))
                .successHandler(loginSuccessHandler())
            )
            .logout(logout -> logout
                .logoutUrl("/api/auth/logout")
                .logoutSuccessHandler((req, res, auth) -> res.setStatus(HttpServletResponse.SC_OK))
            )
            .httpBasic(Customizer.withDefaults()); // Swagger의 basicAuth와 매칭

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(corsProperties.getAllowedOrigins());
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    AuthenticationSuccessHandler loginSuccessHandler() {
        return (HttpServletRequest request, HttpServletResponse response, Authentication authentication) -> {
            // OAuth2 로그인 성공 시 실행
            if (authentication.getPrincipal() instanceof CustomOAuth2User customOAuth2User) {
                log.info("OAuth2 Login Success - User ID: {}, nickname: {}",
                    customOAuth2User.getUserId(),
                    customOAuth2User.getNickname());

                String accessToken = jwtUtil.generateToken(
                    String.valueOf(customOAuth2User.getUserId()));
                String refreshToken = jwtUtil.generateRefreshToken(
                    String.valueOf(customOAuth2User.getUserId()));

                // Refresh Token을 HttpOnly 쿠키에 저장
                CookieUtil.addHttpOnlyCookie(response, "refresh_token", refreshToken, refreshTokenExpiration);

                // 일회용 인증 코드 생성 (accessToken을 URL로 노출하지 않기 위함)
                String authCode = authCodeService.generateAuthCode(
                    String.valueOf(customOAuth2User.getUserId()),
                    customOAuth2User.getNickname(),
                    customOAuth2User.getName(),
                    accessToken
                );

                OAuth2AuthenticationToken oauthToken = (OAuth2AuthenticationToken) authentication;
                OAuth2AuthorizedClient client = authorizedClientService
                    .loadAuthorizedClient(
                        oauthToken.getAuthorizedClientRegistrationId(),
                        oauthToken.getName()
                    );
                String githubAccessToken = client.getAccessToken().getTokenValue();

                String encryptedToken = null;
                try {
                    encryptedToken = aesUtil.encrypt(githubAccessToken);
                } catch (Exception e) {
                    throw new RuntimeException(e);
                }
                redisTemplate.opsForValue().set(
                    "github:token:" + customOAuth2User.getUserId(),
                    encryptedToken,
                    // GitHub token은 보통 만료 없음, 하지만 안전하게 7일 설정
                    7, TimeUnit.DAYS
                );

                // 프론트엔드로 리다이렉트 (일회용 코드만 전달)
                String redirectUrl = String.format(
                    "%s/auth/callback?code=%s",
                    clientOrigin,
                    authCode
                );

                response.sendRedirect(redirectUrl);
            } else {
                response.sendRedirect(clientOrigin);
            }
        };
    }

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
