package com.e102.ssarchive.conversation.repository;

import java.util.UUID;

public interface ConversationRepositoryCustom {

  Long countTodayActiveSessions(UUID userId);

}
