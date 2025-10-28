package com.e102.ssarchive.user.service;

import com.e102.ssarchive.common.util.JwtUtil;
import com.e102.ssarchive.user.dto.request.SignupRequest;
import com.e102.ssarchive.user.dto.response.SignupResponse;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@RequiredArgsConstructor
@Service
public class UserServiceImpl implements UserService{

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    @Transactional
    @Override
    public SignupResponse createUser(SignupRequest signupRequest) {

        User user = signupRequest.toEntity();
        user.encodePassword(encoder);
        userRepository.save(user);

        UUID userUuid = user.getUuid();
        String token = jwtUtil.generateToken(String.valueOf(userUuid));

        return SignupResponse.builder()
            .accessToken(token)
            .uuid(userUuid)
            .name(user.getName())
            .build();
    }
}
