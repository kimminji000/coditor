package com.e102.ssarchive.conversation.dto.common;


import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ConversationMessageDto {

  private MessageRole role;
  private String content;
  private LocalDateTime timeStamp;


  public static ConversationMessageDto createUserMessageDto(
      ConversationContent conversationContent) {
    return createMessageDto(MessageRole.USER, conversationContent);
  }

  public static ConversationMessageDto createAiMessageDto(ConversationContent conversationContent) {
    return createMessageDto(MessageRole.ASSISTANT, conversationContent);
  }

  private static ConversationMessageDto createMessageDto(MessageRole role,
      ConversationContent conversationContent) {
    return ConversationMessageDto.builder()
        .role(role)
        .content(conversationContent.getContent())
        .timeStamp(LocalDateTime.now())
        .build();
  }
}
