package com.e102.ssarchive.search.controller;

import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.service.ProjectSearchService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Search", description = "검색 관련 API")
@RestController
@RequestMapping("/search")
@RequiredArgsConstructor
public class SearchController {

    private final ProjectSearchService service;

    @PostMapping
    public ProjectSearchResponse search(@RequestBody ProjectSearchRequest req) {
        return service.search(req);
    }
}
