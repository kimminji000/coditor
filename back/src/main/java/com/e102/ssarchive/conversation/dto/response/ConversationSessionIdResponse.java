package com.e102.ssarchive.conversation.dto.response;

import com.e102.ssarchive.conversation.entity.Conversation;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ConversationSessionIdResponse {

  private UUID conversationId;

  public static ConversationSessionIdResponse fromEntity(Conversation conversation) {
    return ConversationSessionIdResponse.builder()
        .conversationId(conversation.getUuid())
        .build();
  }
}
