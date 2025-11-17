package com.e102.ssarchive.user.service;


import com.e102.ssarchive.conversation.repository.ConversationRepository;
import com.e102.ssarchive.user.dto.response.UserCommitActivityResponse;
import com.e102.ssarchive.user.dto.response.UserConversationActivityResponse;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class UserActivityServiceImpl implements UserActivityService {

  private final ConversationRepository conversationRepository;

  @Override
  public UserCommitActivityResponse findTodayUserCommitActivity(UUID userUuid) {
    return null;
  }

  @Override
  public UserConversationActivityResponse findTodayUserConversationActivity(UUID userUuid) {
    Integer todayConversation = conversationRepository.countTodayActiveSessions(userUuid)
        .intValue();

    return UserConversationActivityResponse.fromCount(todayConversation);
  }
}
