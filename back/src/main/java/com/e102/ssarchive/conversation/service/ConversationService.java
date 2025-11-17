package com.e102.ssarchive.conversation.service;

import com.e102.ssarchive.conversation.dto.common.ConversationContent;
import com.e102.ssarchive.conversation.dto.common.ConversationMessageDto;
import com.e102.ssarchive.conversation.dto.response.ConversationSessionIdResponse;
import java.util.UUID;

public interface ConversationService {

  public ConversationSessionIdResponse createNewConversationId(UUID userId);

  public ConversationMessageDto getResponseFromAi(String conversationId, UUID userId,
      ConversationContent conversationContent);
}
