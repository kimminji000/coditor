package com.e102.ssarchive.project.service;

import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.response.ProjectBookmarkCreateResponse;
import com.e102.ssarchive.project.dto.response.ProjectCreateResponse;

public interface ProjectService {
    ProjectCreateResponse insertProject(ProjectCreateRequest projectCreateRequest);
    ProjectBookmarkCreateResponse insertProjectBookmark(String projectId, String userUuid);
}
