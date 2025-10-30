// ssarchive/tag/controller/TagController.java
package com.e102.ssarchive.tag.controller;

import com.e102.ssarchive.tag.dto.response.TagListApiResponse;
import com.e102.ssarchive.tag.entity.TagType;
import com.e102.ssarchive.tag.service.TagService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Tag", description = "태그 관련 API")
@RestController
@RequestMapping("/tags")
@RequiredArgsConstructor
public class TagController {

    private final TagService tagService;

    @Operation(summary = "태그 목록 조회 (프로젝트 수 순)",
        description = "태그 목록을 프로젝트 수 순(인기 순)으로 정렬하여 조회합니다. (Tags_001, Tags_003, Tags_004)")
    @GetMapping
    public ResponseEntity<TagListApiResponse> getTags(
        @Parameter(description = "태그 타입 필터 (TECH, DOMAIN, FEATURE)")
        @RequestParam(required = false) TagType tagType,

        @Parameter(description = "페이지 정보 (page: 0부터 시작, size: 기본 32)")
        @PageableDefault(size = 32) Pageable pageable
    ) {
        TagListApiResponse response = tagService.getTags(tagType, pageable);
        return ResponseEntity.ok(response);
    }
}
