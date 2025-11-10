package com.e102.ssarchive.conversation.service;

import com.e102.ssarchive.conversation.dto.ConversationSessionIdResponse;
import java.util.UUID;

public interface ConversationService {
  public ConversationSessionIdResponse createNewConversationId(String myProjectId, UUID userId);
}
