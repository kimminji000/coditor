package com.e102.ssarchive.common.config;

import com.e102.ssarchive.auth.oauth.CustomOAuth2User;
import com.e102.ssarchive.auth.oauth.CustomOAuth2UserService;
import com.e102.ssarchive.common.config.cors.CorsProperties;
import com.e102.ssarchive.common.util.CookieUtil;
import com.e102.ssarchive.common.util.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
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

                // URL 인코딩
                String encodedNickname = URLEncoder.encode(customOAuth2User.getNickname(), StandardCharsets.UTF_8);
                String encodedName = URLEncoder.encode(customOAuth2User.getName(), StandardCharsets.UTF_8);

                // 프론트엔드로 리다이렉트 (쿼리 파라미터에 토큰 포함)
                String redirectUrl = String.format(
                    "%s/auth/callback?accessToken=%s&userUuid=%s&nickname=%s&name=%s",
                    clientOrigin,
                    accessToken,
                    customOAuth2User.getUserId(),
                    encodedNickname,
                    encodedName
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
