package com.e102.ssarchive.search.controller;

import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.request.SearchRequest;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.dto.response.SearchResponse;
import com.e102.ssarchive.search.entity.TagDocument;
import com.e102.ssarchive.search.service.SearchService;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Search", description = "검색 관련 API")
@RestController
@RequestMapping("/search")
@RequiredArgsConstructor
public class SearchController {

    private final SearchService searchService;

    @PostMapping
    public SearchResponse search(
        @RequestBody SearchRequest request
    ) {
        return searchService.search(request);
    }

    @PostMapping("/projects")
    public ProjectSearchResponse searchProject(@RequestBody ProjectSearchRequest request) {
        return searchService.searchProject(request);
    }

    @GetMapping("/suggest")
    public List<TagDocument> tagSuggest(@RequestParam String prefix) {
        return searchService.suggest(prefix);
    }
}
