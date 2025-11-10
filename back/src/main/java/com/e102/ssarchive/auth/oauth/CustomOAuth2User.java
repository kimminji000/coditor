package com.e102.ssarchive.auth.oauth;

import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.user.OAuth2User;

import java.util.Collection;
import java.util.Collections;
import java.util.Map;
import java.util.UUID;

@Getter
public class CustomOAuth2User implements OAuth2User {

    private final UUID userId;
    private final String email;
    private final String name;
    private final Map<String, Object> attributes;

    public CustomOAuth2User(UUID userId, String email, String name, Map<String, Object> attributes) {
        this.userId = userId;
        this.email = email;
        this.name = name;
        this.attributes = attributes;
    }

    @Override
    public Map<String, Object> getAttributes() {
        return attributes;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // 기본 권한 설정 (필요시 User 엔티티에 role 필드를 추가하여 사용)
        return Collections.emptyList();
    }

    @Override
    public String getName() {
        return name;
    }
}
