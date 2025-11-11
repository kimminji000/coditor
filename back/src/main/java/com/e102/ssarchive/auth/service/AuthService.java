package com.e102.ssarchive.auth.service;

import com.e102.ssarchive.auth.dto.request.LoginRequest;
import com.e102.ssarchive.auth.dto.response.ExchangeTokenResponse;
import com.e102.ssarchive.auth.dto.response.LoginResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public interface AuthService {

    LoginResponse login(LoginRequest loginRequest, HttpServletResponse response);

    void logout(HttpServletRequest request, HttpServletResponse response);

    String reissueToken(HttpServletRequest request);

    ExchangeTokenResponse exchangeToken(String code);
}

