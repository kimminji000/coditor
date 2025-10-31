package com.e102.ssarchive.project.service;

import com.e102.ssarchive.project.dto.request.ProjectInfoDto;
import com.e102.ssarchive.project.dto.response.InsertProjectResponse;

public interface ProjectService {
    InsertProjectResponse insertProject(ProjectInfoDto projectInfoDto);
}
