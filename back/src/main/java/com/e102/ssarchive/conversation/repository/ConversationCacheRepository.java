package com.e102.ssarchive.conversation.repository;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.conversation.dto.common.ConversationMessageDto;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.ZoneOffset;
import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Repository;

@Slf4j
@Repository
@RequiredArgsConstructor
public class ConversationCacheRepository {

  private final StringRedisTemplate redisTemplate;
  private final ObjectMapper objectMapper;

  private static String generateConversationContextKey(UUID conversationUuid) {
    return String.format("conversation:context:%s", conversationUuid);
  }

  public void addOrUpdateConversationContext(UUID conversationUuid,
      ConversationMessageDto message) {
    String key = generateConversationContextKey(conversationUuid);
    try {
      String jsonMessage = objectMapper.writeValueAsString(message);
      double score = (double) message.getTimeStamp()
          .toInstant(ZoneOffset.UTC)
          .toEpochMilli();
      redisTemplate.opsForZSet().add(key, jsonMessage, score);
//      redisTemplate.expire(key, 24, TimeUnit.HOURS);
    } catch (JsonProcessingException e) {
      log.error("메세지 직렬화 실패: {}", message, e);
      throw new BusinessException(ErrorCode.JSON_PROCESSING_FAILED);
    } catch (NumberFormatException e) {
      log.error("유효하지 않은 timestamp DTO: {}", message.getTimeStamp(), e);
      throw new BusinessException(ErrorCode.INVALID_TIMESTAMP);
    }
  }

  public List<ConversationMessageDto> getConversationContext(UUID conversationUuid) {
    String key = generateConversationContextKey(conversationUuid);
    Set<String> jsonMessages = redisTemplate.opsForZSet().range(key, 0, -1);

    if (jsonMessages == null || jsonMessages.isEmpty()) {
      return Collections.emptyList();
    }

    // 2. JSON 문자열 리스트를 DTO 리스트로 역직렬화
    return jsonMessages.stream()
        .map(this::deserializeMessage)
        .collect(Collectors.toList());
  }

  public List<ConversationMessageDto> getLatestConversationContext(UUID conversationUuid,
      long count) {
    String key = generateConversationContextKey(conversationUuid);

    // 최신 순 count 개만 조회
    Set<String> jsonMessages = redisTemplate.opsForZSet().reverseRange(key, 0, count - 1);

    if (jsonMessages == null || jsonMessages.isEmpty()) {
      return Collections.emptyList();
    }

    return jsonMessages.stream()
        .map(this::deserializeMessage)
        .collect(Collectors.toList());
  }

  //  Json 역직렬화 메서드
  private ConversationMessageDto deserializeMessage(String jsonMessage) {
    try {
      return objectMapper.readValue(jsonMessage, ConversationMessageDto.class);
    } catch (JsonProcessingException e) {
      // 캐시에 저장된 데이터가 손상되었거나 DTO가 변경됨
      log.error("Redis 메시지 역직렬화 실패: {}", jsonMessage, e);
      // add 메서드와 동일한 예외를 던져 일관성 유지
      throw new BusinessException(ErrorCode.JSON_PROCESSING_FAILED);
    }
  }

}
