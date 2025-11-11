package com.e102.ssarchive.tag.controller;

import com.e102.ssarchive.project.dto.response.ProjectListByTagResponse;
import com.e102.ssarchive.tag.dto.response.TagDetailResponse;
import com.e102.ssarchive.tag.dto.response.TagListResponse;
import com.e102.ssarchive.tag.entity.TagType;
import com.e102.ssarchive.tag.service.TagService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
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
        description = "태그 목록을 프로젝트 수 순(인기 순)으로 정렬하여 조회합니다.")
    @GetMapping
    public ResponseEntity<TagListResponse> getTags(
        @RequestParam(required = false) TagType tagType,

        @PageableDefault(size = 32) Pageable pageable
    ) {
        TagListResponse response = tagService.getTags(tagType, pageable);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "태그 상세 조회",
        description = "태그의 상세 정보 (기본 정보, 기수별 사용 추이, 연관 기술 스택)를 조회합니다.")
    @GetMapping("/{tagUuid}")
    public ResponseEntity<TagDetailResponse> getTagDetail(
        @Parameter(description = "태그의 UUID") @PathVariable UUID tagUuid
    ) {
        TagDetailResponse response = tagService.getTagDetail(tagUuid);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "태그별 프로젝트 목록 조회",
        description = "특정 태그가 사용된 프로젝트 목록을 페이지네이션하여 조회합니다.")
    @GetMapping("/{tagUuid}/projects")
    public ResponseEntity<ProjectListByTagResponse> getProjectsByTag(
        @Parameter(description = "태그의 UUID") @PathVariable UUID tagUuid,
        @PageableDefault(size = 20) Pageable pageable
    ) {
        ProjectListByTagResponse response = tagService.getProjectsByTag(tagUuid, pageable);
        return ResponseEntity.ok(response);
    }
}
