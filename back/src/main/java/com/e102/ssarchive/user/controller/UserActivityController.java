package com.e102.ssarchive.user.controller;

import com.e102.ssarchive.user.dto.response.UserCommitActivityResponse;
import com.e102.ssarchive.user.dto.response.UserConversationActivityResponse;
import com.e102.ssarchive.user.service.UserActivityService;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/users/activity")
@RequiredArgsConstructor
public class UserActivityController {

  private final UserActivityService userActivityService;

  @GetMapping("/conversations/today")
  public ResponseEntity<?> getTodayConversationSessionCount(
      Authentication authentication) {
    String userUuid = authentication.getPrincipal().toString();
    UserConversationActivityResponse response = userActivityService.findTodayUserConversationActivity(
        UUID.fromString(userUuid));
    return ResponseEntity.ok(response);
  }

  @GetMapping("/commits/today")
  public ResponseEntity<?> getTodayCommitCount(
      Authentication authentication) {
    String userUuid = authentication.getPrincipal().toString();
    UserCommitActivityResponse response = userActivityService.findTodayUserCommitActivity(
        UUID.fromString(userUuid));
    return ResponseEntity.ok(response);
  }


}
