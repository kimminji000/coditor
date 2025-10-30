package com.e102.ssarchive.search.service;

import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;

public interface ProjectSearchService {

    ProjectSearchResponse search(ProjectSearchRequest request);
}
