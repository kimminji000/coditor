package com.e102.ssarchive.github.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.ZonedDateTime;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Getter
@NoArgsConstructor
@ToString
public class GithubEventDto {

  private String type;

  @JsonProperty("created_at")
  private ZonedDateTime createdAt;

  private Payload payload;

  @Getter
  @NoArgsConstructor
  @ToString
  public static class Payload {

    private int size; // 커밋 개수
  }
}
