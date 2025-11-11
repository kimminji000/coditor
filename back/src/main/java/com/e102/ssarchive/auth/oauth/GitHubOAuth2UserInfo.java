package com.e102.ssarchive.auth.oauth;

import java.util.Map;

public class GitHubOAuth2UserInfo implements OAuth2UserInfo {

    private final Map<String, Object> attributes;

    public GitHubOAuth2UserInfo(Map<String, Object> attributes) {
        this.attributes = attributes;
    }

    @Override
    public String getProviderId() {
        return String.valueOf(attributes.get("id"));
    }

    @Override
    public String getProvider() {
        return "github";
    }

    @Override
    public String getNickname() {
        return (String) attributes.get("login");
    }

    @Override
    public String getName() {
        String name = (String) attributes.get("name");
        if (name == null || name.trim().isEmpty()) {
            return (String) attributes.get("login");
        }
        return name;
    }
}
