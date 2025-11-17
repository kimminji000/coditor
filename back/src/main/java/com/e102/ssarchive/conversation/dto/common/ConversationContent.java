package com.e102.ssarchive.conversation.dto.common;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class ConversationContent {

  @NotBlank(message = "content는 필수이며, 공백일 수 없습니다")
  private String content;
}
