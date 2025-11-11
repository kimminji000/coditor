package com.e102.ssarchive.search.service;

import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.entity.TagDocument;
import java.util.List;

public interface ProjectSearchService {

    ProjectSearchResponse search(ProjectSearchRequest request);

    List<TagDocument> suggest(String prefix);
}
