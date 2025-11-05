package com.e102.ssarchive.project.service;

import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.response.ProjectBookmarkResponse;
import com.e102.ssarchive.project.dto.response.ProjectCreateResponse;
import com.e102.ssarchive.project.dto.response.ProjectListResponse;
import com.e102.ssarchive.project.dto.response.ProjectDetailResponse;

public interface ProjectService {
    ProjectCreateResponse insertProject(ProjectCreateRequest projectCreateRequest);
    ProjectDetailResponse findProjectById(String projectId);
    ProjectBookmarkResponse insertProjectBookmark(String projectId, String userId);
    ProjectBookmarkResponse deleteProjectBookmark(String projectId, String userId);
    ProjectListResponse getProjects(int page, int size, String sort);
}
