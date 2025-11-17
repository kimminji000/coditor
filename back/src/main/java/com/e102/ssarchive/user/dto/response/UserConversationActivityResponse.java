package com.e102.ssarchive.user.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserConversationActivityResponse {

  private Boolean isConversation;
  private Integer totalConversation;

  public static UserConversationActivityResponse fromCount(Integer count) {
    return UserConversationActivityResponse.builder()
        .isConversation(count > 0)
        .totalConversation(count)
        .build();
  }

}
