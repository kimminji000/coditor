package com.e102.ssarchive.conversation.controller;

import com.e102.ssarchive.conversation.dto.common.ConversationContent;
import com.e102.ssarchive.conversation.dto.common.ConversationMessageDto;
import com.e102.ssarchive.conversation.dto.response.ConversationSessionIdResponse;
import com.e102.ssarchive.conversation.service.ConversationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Conversation", description = "챗봇 관련 API")
@RestController
@RequestMapping("/conversations")
@RequiredArgsConstructor
public class ConversationController {

  private final ConversationService conversationService;

  @PostMapping()
  @Operation(summary = "새로운 채팅 세션 생성 API", description = "새로운 채팅 세션을 생성하는 API 입니다")
  public ResponseEntity<?> createNewConversationSession(
      @Parameter(hidden = true) Authentication authentication) {
    UUID userId = UUID.fromString(authentication.getPrincipal().toString());
    ConversationSessionIdResponse response = conversationService.createNewConversationId(userId);
    return ResponseEntity.ok(response);
  }

  @PostMapping("{conversationUuid}")
  @Operation(summary = "채팅 메시지 전달 및 답변 생성 API", description = "사용자의 메시지를 전달하고 그에 따른 AI 답변을 생성하는 API 입니다")
  public ResponseEntity<?> sendAndGetMessage(@PathVariable String conversationUuid,
      @RequestBody ConversationContent conversationContent,
      @Parameter(hidden = true) Authentication authentication) {

    UUID userId = UUID.fromString(authentication.getPrincipal().toString());
    ConversationMessageDto response = conversationService.getResponseFromAi(conversationUuid,
        userId, conversationContent);
    return ResponseEntity.ok(response);
  }
}
