package com.e102.ssarchive.project.event;

import com.e102.ssarchive.project.dto.request.ProjectTagsRequest;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.UUID;

@Getter
@AllArgsConstructor
public class ProjectTagEvent {
    private final UUID projectId;
    private final ProjectTagsRequest tags;
}
