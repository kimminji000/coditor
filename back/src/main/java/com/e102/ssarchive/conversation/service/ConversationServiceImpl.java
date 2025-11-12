package com.e102.ssarchive.conversation.service;

import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.common.util.UUIDUtil;
import com.e102.ssarchive.conversation.dto.common.ConversationContent;
import com.e102.ssarchive.conversation.dto.common.ConversationMessageDto;
import com.e102.ssarchive.conversation.dto.common.MessageRole;
import com.e102.ssarchive.conversation.dto.request.ConversationAiServerRequest;
import com.e102.ssarchive.conversation.dto.response.ConversationSessionIdResponse;
import com.e102.ssarchive.conversation.entity.Conversation;
import com.e102.ssarchive.conversation.repository.ConversationCacheRepository;
import com.e102.ssarchive.conversation.repository.ConversationRepository;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.time.LocalDateTime;
import java.util.List;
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
  private final AiServerClient aiServerClient;
  private final ConversationCacheRepository conversationCacheRepository;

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

  @Override
  public ConversationMessageDto getResponseFromAi(String conversationId, UUID userId,
      ConversationContent conversationContent) {
    UUID conversationUuid = UUIDUtil.stringToUuid(conversationId);

    // Redis에 메시지 context 불러오기
    List<ConversationMessageDto> context = conversationCacheRepository.getLatestConversationContext(
        conversationUuid, 20);

    ConversationAiServerRequest request = ConversationAiServerRequest.builder()
        .context(context)
        .content(conversationContent)
        .build();

    ConversationMessageDto userContent = ConversationMessageDto.createUserMessageDto(
        conversationContent);

    // 사용자 메세지 저장
    conversationCacheRepository.addOrUpdateConversationContext(conversationUuid,
        ConversationMessageDto.builder()
            .content(conversationContent.getContent())
            .role(MessageRole.USER)
            .timeStamp(LocalDateTime.now())
            .build());

    //  aiServerClient로 메시지 전달
    ConversationContent aiContent;
    try {
      // .block()은 여전히 null을 반환할 수 있습니다.
      aiContent = aiServerClient.getChatResponse(request).block();
    } catch (Exception e) {
      log.error("AI 서버 응답 실패: {}", e.getMessage());
      // 여기서 BusinessException 등을 던져서 로직 중단
      throw new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR);
    }
    if (aiContent == null || aiContent.getContent() == null) {
      log.error("AI 서버가 비어있는 응답(null)을 반환했습니다.");
      // 비어있는 응답도 예외 처리
      throw new BusinessException(ErrorCode.AI_EMPTY_RESPONSE);
    }

    ConversationMessageDto response = ConversationMessageDto.createAiMessageDto(aiContent);

    // 응답도 redis에 캐싱
    conversationCacheRepository.addOrUpdateConversationContext(conversationUuid, userContent);
    conversationCacheRepository.addOrUpdateConversationContext(conversationUuid, response);
    return response;
  }
}
