package com.e102.ssarchive.auth.service;

import com.e102.ssarchive.auth.dto.response.ExchangeTokenResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public interface AuthService {

    void logout(HttpServletRequest request, HttpServletResponse response);

    String reissueToken(HttpServletRequest request);

    ExchangeTokenResponse exchangeToken(String code);
}

