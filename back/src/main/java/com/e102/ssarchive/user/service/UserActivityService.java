package com.e102.ssarchive.user.service;

import com.e102.ssarchive.user.dto.response.UserCommitActivityResponse;
import com.e102.ssarchive.user.dto.response.UserConversationActivityResponse;
import java.util.UUID;

public interface UserActivityService {

  UserCommitActivityResponse findTodayUserCommitActivity(UUID userUuid);

  UserConversationActivityResponse findTodayUserConversationActivity(UUID userUuid);

}
