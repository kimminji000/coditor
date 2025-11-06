package com.e102.ssarchive.project.dto.common;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class AiSimilarProjectResponse {
  @JsonProperty("base_project")
  private String baseProject;

  @JsonProperty("similar_project")
  private SimilarProject similarProject;

  static record SimilarProject(String uuid, Integer similarity) {
  }
}

