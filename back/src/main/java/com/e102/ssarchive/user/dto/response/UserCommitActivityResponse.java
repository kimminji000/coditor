package com.e102.ssarchive.user.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserCommitActivityResponse {

  private Boolean isCommit;
  private Integer totalCommit;

  public static UserCommitActivityResponse fromTotal(Integer cnt) {
    return UserCommitActivityResponse.builder()
        .isCommit(cnt > 0)
        .totalCommit(cnt)
        .build();
  }
}
