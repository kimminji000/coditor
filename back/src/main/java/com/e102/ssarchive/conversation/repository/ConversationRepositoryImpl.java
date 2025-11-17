package com.e102.ssarchive.conversation.repository;

import static com.e102.ssarchive.conversation.entity.QChat.chat;
import static com.e102.ssarchive.conversation.entity.QChatMessage.chatMessage;

import com.querydsl.jpa.impl.JPAQueryFactory;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;


@Repository
@RequiredArgsConstructor
public class ConversationRepositoryImpl implements ConversationRepositoryCustom {

  private final JPAQueryFactory queryFactory;

  @Override
  public Long countTodayActiveSessions(UUID userId) {
    // 오늘 00:00:00 ~ 내일 00:00:00 범위 설정
    LocalDate today = LocalDate.now();
    LocalDateTime startOfDay = today.atStartOfDay();
    LocalDateTime endOfDay = today.plusDays(1).atStartOfDay();

    // 쿼리 실행
    Long count = queryFactory
        .select(chatMessage.chat.uuid.countDistinct()) // 핵심: 중복된 세션 ID 제거하고 개수만 셈
        .from(chatMessage)
        .join(chatMessage.chat, chat) // 채팅 메시지 -> 채팅 세션 조인
        .where(
            chat.user.uuid.eq(userId),        // 해당 유저의 채팅방이면서
            chatMessage.createdAt.goe(startOfDay), // 오늘 0시 이후
            chatMessage.createdAt.lt(endOfDay)     // 내일 0시 이전
        )
        .fetchOne();

    return count != null ? count : 0L;
  }
}
