package com.e102.ssarchive.project.dto.response;

import java.util.Collections;
import java.util.List;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class SimilarProjectListResponse {
  private UUID baseProjectUuid;
  List<SimilarProject> similarProjects;

  public static SimilarProjectListResponse empty(UUID baseProjectUuid) {
    return new SimilarProjectListResponse(baseProjectUuid, Collections.emptyList());
  }

  public record SimilarProject(
      String id,
      String title,
      String summary,
      Integer ordinalNum,
      String track,
      List<ProjectListResponse.Item.Tag> tags,
      Integer bookmarks,
      Integer similarity
  ) {
    public record Tag(String type, String name) {
    }
  }
}
