package com.e102.ssarchive.conversation.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.conversation.dto.ConversationSessionIdResponse;
import com.e102.ssarchive.conversation.entity.Conversation;
import com.e102.ssarchive.conversation.repository.ConversationRepository;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class ConversationServiceImpl implements ConversationService {

  private final UserRepository userRepository;
  private final ConversationRepository conversationRepository;

  @Override
  public ConversationSessionIdResponse createNewConversationId(UUID userId) {
//    UUID myProjectUuid = UUIDUtil.stringToUuid(myProjectId);
//    MyProject myProject = myProjectRepository.findById(myProjectUuid).orElseThrow(() -> {
//      log.warn("존재하지 않는 사용자 프로젝트 uuid. my project id: {}", myProjectId);
//      return new BusinessException(ErrorCode.NOT_FOUND_MY_PROJECT);
//    });
    User user = userRepository.findById(userId).orElseThrow(() -> {
      log.warn("존재하지 않는 사용자 uuid");
      return new BusinessException(ErrorCode.USER_NOT_FOUND);
    });

    Conversation conversation = conversationRepository.save(Conversation.builder()
        .user(user)
        .build());

    return ConversationSessionIdResponse.fromEntity(conversation);
  }
}
