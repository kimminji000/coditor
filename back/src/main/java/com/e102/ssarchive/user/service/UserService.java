package com.e102.ssarchive.user.service;

import com.e102.ssarchive.user.dto.request.SignupRequest;
import com.e102.ssarchive.user.dto.response.SignupResponse;

public interface UserService {
    SignupResponse createUser(SignupRequest signupRequest);
}
