package com.e102.ssarchive.user.service;


import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.conversation.repository.ConversationRepository;
import com.e102.ssarchive.github.service.GithubService;
import com.e102.ssarchive.user.dto.response.UserCommitActivityResponse;
import com.e102.ssarchive.user.dto.response.UserConversationActivityResponse;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class UserActivityServiceImpl implements UserActivityService {

  private final ConversationRepository conversationRepository;
  private final UserRepository userRepository;
  private final GithubService githubService;

  @Override
  public UserCommitActivityResponse findTodayUserCommitActivity(UUID userUuid) {
    User user = userRepository.findById(userUuid).orElseThrow(() -> {
      log.warn("깃허브 조회 중 해당하는 유저 존재하지 않음. userUuid: {}", userUuid);
      return new BusinessException(ErrorCode.USER_NOT_FOUND);
    });
    int todayCommit = githubService.getTodayCommitCount(user.getNickname(), userUuid.toString());
    return UserCommitActivityResponse.fromTotal(todayCommit);
  }

  @Override
  public UserConversationActivityResponse findTodayUserConversationActivity(UUID userUuid) {
    Integer todayConversation = conversationRepository.countTodayActiveSessions(userUuid)
        .intValue();

    return UserConversationActivityResponse.fromCount(todayConversation);
  }
}
