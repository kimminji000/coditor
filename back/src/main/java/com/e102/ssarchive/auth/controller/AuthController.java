package com.e102.ssarchive.auth.controller;

import com.e102.ssarchive.auth.dto.request.ExchangeTokenRequest;
import com.e102.ssarchive.auth.dto.request.LoginRequest;
import com.e102.ssarchive.auth.dto.response.ExchangeTokenResponse;
import com.e102.ssarchive.auth.dto.response.LoginResponse;
import com.e102.ssarchive.auth.dto.response.ReissueTokenResponse;
import com.e102.ssarchive.auth.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.view.RedirectView;

@Tag(name = "Auth", description = "인증 관련 API")
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @Operation(summary = "자체 로그인", description = "이메일과 비밀번호를 이용해 로그인을 수행합니다.")
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest,
        HttpServletResponse response) {
        return ResponseEntity.ok(authService.login(loginRequest, response));
    }

    @Operation(summary = "로그아웃", description = "로그아웃을 수행합니다.")
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request, HttpServletResponse response) {
        authService.logout(request, response);
        return ResponseEntity.ok().build();
    }

    @Operation(summary = "토큰 재발급", description = "리프레시 토큰을 이용해 액세스 토큰을 재발급합니다.")
    @PostMapping("/tokens")
    public ResponseEntity<ReissueTokenResponse> reissueToken(HttpServletRequest request) {
        String accessToken = authService.reissueToken(request);
        return ResponseEntity.ok(new ReissueTokenResponse(accessToken));
    }

    @Operation(summary = "GitHub OAuth2 로그인", description = "GitHub OAuth2 로그인을 시작합니다.")
    @GetMapping("/login/github")
    public RedirectView loginWithGitHub() {
        // Spring Security가 /oauth2/authorization/github로 자동으로 리디렉트
        return new RedirectView("/api/oauth2/authorization/github");
    }

    @Operation(summary = "인증 코드를 토큰으로 교환", description = "OAuth2 로그인 후 받은 일회용 인증 코드를 액세스 토큰과 사용자 정보로 교환합니다.")
    @PostMapping("/exchange")
    public ResponseEntity<ExchangeTokenResponse> exchangeToken(
        @Valid @RequestBody ExchangeTokenRequest request) {
        return ResponseEntity.ok(authService.exchangeToken(request.code()));
    }
}