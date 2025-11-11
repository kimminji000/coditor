package com.e102.ssarchive.project.controller;

import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.response.ProjectBookmarkResponse;
import com.e102.ssarchive.project.dto.response.ProjectCreateResponse;
import com.e102.ssarchive.project.dto.response.ProjectListResponse;
import com.e102.ssarchive.project.dto.response.ProjectDetailResponse;
import com.e102.ssarchive.project.dto.response.SimilarProjectListResponse;
import com.e102.ssarchive.project.dto.response.SimilarProjectListResponse.SimilarProject;
import com.e102.ssarchive.project.service.ProjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Project", description = "프로젝트 관련 API")
@RestController
@RequestMapping("/projects")
@RequiredArgsConstructor
public class ProjectController {
    private final ProjectService projectService;

    @Operation(summary = "프로젝트 등록 API", description = "프로젝트 정보를 받아 db에 저장한 뒤 프로젝트 id를 리턴합니다 ")
    @PostMapping()
    public ResponseEntity<ProjectCreateResponse> createProject(@Valid @RequestBody ProjectCreateRequest projectInfo) {
        ProjectCreateResponse response = projectService.insertProject(projectInfo);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "프로젝트 목록 조회 API", description = "프로젝트 목록을 ES로부터 받아 조회합니다.")
    @GetMapping
    public ResponseEntity<ProjectListResponse> getProjects(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "30") int size,
                                                           @RequestParam(defaultValue = "ordinalDesc") String sort) {
        ProjectListResponse response = projectService.getProjects(page, size, sort);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "프로젝트 상세 조회 API", description = "프로젝트 id를 받아 프로젝트 상세 정보를 리턴합니다.")
    @GetMapping("/{projectUuid}")
    public ResponseEntity<?> searchProjectDetail(@PathVariable String projectUuid) {
        ProjectDetailResponse response = projectService.findProjectById(projectUuid);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "프로젝트 북마크 생성 API", description = "프로젝트에 대한 북마크를 생성합니다.")
    @PostMapping("/{projectUuid}/bookmarks")
    public ResponseEntity<ProjectBookmarkResponse> createProjectBookmark(@Parameter(description = "북마크 할 프로젝트 UUID") @PathVariable String projectUuid,
                                                                         @Parameter(hidden = true) Authentication authentication) {
        String userUuid = authentication.getPrincipal().toString();
        ProjectBookmarkResponse response = projectService.insertProjectBookmark(projectUuid, userUuid);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "프로젝트 북마크 삭제 API", description = "프로젝트에 대한 북마크를 삭제합니다")
    @DeleteMapping("/{projectUuid}/bookmarks")
    public ResponseEntity<ProjectBookmarkResponse> deleteProjectBookmark(@Parameter(description = "북마크 할 프로젝트 UUID") @PathVariable String projectUuid,
                                                                         @Parameter(hidden = true) Authentication authentication) {
        String userUuid = authentication.getPrincipal().toString();
        ProjectBookmarkResponse response = projectService.deleteProjectBookmark(projectUuid, userUuid);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "유사 프로젝트 목록 조회 API", description = "프로젝트에 대한 유사 프로젝트를 조회합니다")
    @GetMapping("{projectUuid}/similar-projects")
    public ResponseEntity<SimilarProjectListResponse> searchSimilarProjects(@PathVariable String projectUuid) {
        SimilarProjectListResponse response = projectService.getSimilarProjects(projectUuid);
        return ResponseEntity.ok(response);
    }

}
