package com.e102.ssarchive.auth.oauth;

import java.util.Map;

public interface OAuth2UserInfo {
    String getProviderId();
    String getProvider();
    String getNickname();
    String getName();
}
