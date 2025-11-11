package com.e102.ssarchive.project.dto.response;

import com.querydsl.core.annotations.QueryProjection;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class ProjectForTagResponse {

    private UUID projectUuid;
    private String title;
    private String summary;
    private Long scrapCount;

    @QueryProjection
    public ProjectForTagResponse(UUID projectUuid, String title, String summary, Long scrapCount) {
        this.projectUuid = projectUuid;
        this.title = title;
        this.summary = summary;
        this.scrapCount = scrapCount;
    }
}
