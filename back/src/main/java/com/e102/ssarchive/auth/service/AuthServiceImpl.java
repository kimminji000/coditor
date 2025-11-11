package com.e102.ssarchive.auth.service;

import com.e102.ssarchive.auth.dto.request.LoginRequest;
import com.e102.ssarchive.auth.dto.response.ExchangeTokenResponse;
import com.e102.ssarchive.auth.dto.response.LoginResponse;
import com.e102.ssarchive.auth.service.AuthCodeService.AuthCodeData;
import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.common.util.AesUtil;
import com.e102.ssarchive.common.util.CookieUtil;
import com.e102.ssarchive.common.util.JwtUtil;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.time.Duration;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService{

    private final UserRepository userRepository;
    private final StringRedisTemplate redisTemplate;
    private final BCryptPasswordEncoder encoder;
    private final JwtUtil jwtUtil;
    private final AesUtil aesUtil;
    private final AuthCodeService authCodeService;

    @Value("${jwt.refresh-token-expiration}")
    private int refreshTokenExpiration;

    @Override
    public LoginResponse login(LoginRequest loginRequest, HttpServletResponse response) {
        User user = userRepository.findByNickname(loginRequest.getNickname())
            .orElseThrow(() -> new BusinessException(ErrorCode.INVALID_SIGNIN));

        if (!encoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new BusinessException(ErrorCode.INVALID_SIGNIN);
        }

        String token = jwtUtil.generateToken(String.valueOf(user.getUuid()));
        String refreshToken = jwtUtil.generateRefreshToken(String.valueOf(user.getUuid()));

        // 쿠키에 refreshToken 저장
        CookieUtil.addHttpOnlyCookie(response, "refresh_token", refreshToken,
            refreshTokenExpiration);

        return LoginResponse.builder()
            .accessToken(token)
            .userUuid(String.valueOf(user.getUuid()))
            .name(user.getName())
            .build();

    }

    @Override
    public void logout(HttpServletRequest request, HttpServletResponse response) {
        String userUuid = (String) request.getAttribute("userUuid");
        String key = "refresh_token:" + userUuid;
        redisTemplate.delete(key); // redis에서 리프레시 토큰 삭제
        CookieUtil.deleteCookie(request, response, "refresh_token"); // 쿠키에 저장된 리프레시 토큰 삭제
    }

    @Override
    public String reissueToken(HttpServletRequest request) {
        String refreshToken = CookieUtil.getCookieValue(request, "refresh_token");

        if (refreshToken == null) {
            throw new BusinessException(ErrorCode.INVALID_REFRESH_TOKEN);
        }

        try {
            jwtUtil.validateToken(refreshToken);

            String userUuid = jwtUtil.getSubject(refreshToken);
            String storedRefreshToken = redisTemplate.opsForValue()
                .get("refresh_token:" + userUuid);

            if (!refreshToken.equals(storedRefreshToken)) {
                throw new BusinessException(ErrorCode.INVALID_REFRESH_TOKEN);
            }

            return jwtUtil.generateToken(userUuid);
        } catch (JwtException | IllegalArgumentException e) {
            throw new BusinessException(ErrorCode.INVALID_REFRESH_TOKEN);
        }

    }

    @Override
    public ExchangeTokenResponse exchangeToken(String code) {
        AuthCodeData authCodeData = authCodeService.validateAndConsume(code);

        if (authCodeData == null) {
            throw new BusinessException(ErrorCode.INVALID_AUTH_CODE);
        }

        String encrypted;
        try {
            encrypted = aesUtil.encrypt(authCodeData.getAccessToken());
        } catch (Exception e) {
            throw new RuntimeException(e);
        }

        redisTemplate.opsForValue()
            .set("github:token:" + authCodeData.getUserUuid(), encrypted, Duration.ofHours(1));

        return new ExchangeTokenResponse(
            authCodeData.getAccessToken(),
            authCodeData.getUserUuid(),
            authCodeData.getNickname(),
            authCodeData.getName()
        );
    }
}
