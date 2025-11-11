package com.e102.ssarchive.project.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Getter;
import org.springframework.data.domain.Page;

@Getter
@Builder
public class ProjectListByTagResponse {

    private final List<ProjectForTagResponse> content;
    private final PageableResponse pageable;

    public static ProjectListByTagResponse of(Page<ProjectForTagResponse> page) {
        return ProjectListByTagResponse.builder()
            .content(page.getContent())
            .pageable(PageableResponse.fromPage(page))
            .build();
    }
}
