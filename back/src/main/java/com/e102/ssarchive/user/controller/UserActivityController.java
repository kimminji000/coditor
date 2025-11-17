package com.e102.ssarchive.user.controller;

import com.e102.ssarchive.user.dto.response.UserCommitActivityResponse;
import com.e102.ssarchive.user.dto.response.UserConversationActivityResponse;
import com.e102.ssarchive.user.service.UserActivityService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "User Activity", description = "사용자 활동 관련 API")
@RestController
@RequestMapping("/users/activity")
@RequiredArgsConstructor
public class UserActivityController {

  private final UserActivityService userActivityService;

  @Operation(summary = "사용자가 오늘 대화한 채팅 세션 개수 조회", description = "사용자가 오늘 대화한 채팅 세션 개수를 조회합니다.")
  @GetMapping("/conversations/today")
  public ResponseEntity<?> getTodayConversationSessionCount(
      Authentication authentication) {
    String userUuid = authentication.getPrincipal().toString();
    UserConversationActivityResponse response = userActivityService.findTodayUserConversationActivity(
        UUID.fromString(userUuid));
    return ResponseEntity.ok(response);
  }

  @Operation(summary = "사용자 오늘 생성한 커밋 개수 조회", description = "사용자가 오늘 생성한 커밋 개수를 조회합니다. (push 한 커밋 개수 기준)")
  @GetMapping("/commits/today")
  public ResponseEntity<?> getTodayCommitCount(
      Authentication authentication) {
    String userUuid = authentication.getPrincipal().toString();
    UserCommitActivityResponse response = userActivityService.findTodayUserCommitActivity(
        UUID.fromString(userUuid));
    return ResponseEntity.ok(response);
  }


}
