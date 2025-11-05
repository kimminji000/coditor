package com.e102.ssarchive.project.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor
public class ProjectBookmarkResponse {
    private UUID projectUuid;
    private Boolean isBookmarked;

    public static ProjectBookmarkResponse createBookmark(UUID projectUuid) {
        return new ProjectBookmarkResponse(projectUuid, true);
    }

    public static ProjectBookmarkResponse deleteBookmark(UUID projectUuid) {
        return new ProjectBookmarkResponse(projectUuid, false);
    }
}
