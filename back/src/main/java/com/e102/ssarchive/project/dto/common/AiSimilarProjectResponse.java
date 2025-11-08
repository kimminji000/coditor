package com.e102.ssarchive.project.dto.common;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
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
  private List<SimilarProject> similarProject;

  public record SimilarProject(String uuid, Integer similarity) {
  }
}

