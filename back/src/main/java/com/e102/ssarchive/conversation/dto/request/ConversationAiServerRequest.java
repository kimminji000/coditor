package com.e102.ssarchive.conversation.dto.request;

import com.e102.ssarchive.conversation.dto.common.ConversationContent;
import com.e102.ssarchive.conversation.dto.common.ConversationMessageDto;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ConversationAiServerRequest {

  List<ConversationMessageDto> context;
  ConversationContent content;

}
