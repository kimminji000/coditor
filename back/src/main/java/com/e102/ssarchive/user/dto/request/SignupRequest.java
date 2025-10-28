package com.e102.ssarchive.user.dto.request;

import com.e102.ssarchive.user.entity.User;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SignupRequest {

    private String email;
    private String password;
    private String name;

    public User toEntity() {
        return User.builder()
            .email(email)
            .password(password)
            .name(name)
            .build();
    }

    private String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value;
    }
}
