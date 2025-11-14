package com.e102.ssarchive.search.service;

import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.request.SearchRequest;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.dto.response.SearchResponse;
import com.e102.ssarchive.search.entity.TagDocument;
import java.util.List;

public interface SearchService {

    SearchResponse search(SearchRequest request);

    ProjectSearchResponse searchProject(ProjectSearchRequest request);

    List<TagDocument> suggest(String prefix);
}
