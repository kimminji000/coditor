package com.e102.ssarchive.conversation.repository;

import com.e102.ssarchive.conversation.entity.Chat;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConversationRepository extends JpaRepository<Chat, UUID>,
    ConversationRepositoryCustom {

}
