package com.e102.ssarchive.project.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor
public class ProjectBookmarkCreateResponse {
    private UUID projectUuid;
    private Boolean isBookmarked;

    public static ProjectBookmarkCreateResponse createBookmark(UUID projectUuid) {
        return new ProjectBookmarkCreateResponse(projectUuid, true);
    }

    public static ProjectBookmarkCreateResponse deleteBookmark(UUID projectUuid) {
        return new ProjectBookmarkCreateResponse(projectUuid, false);
    }
}
