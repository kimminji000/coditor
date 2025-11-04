package com.e102.ssarchive.project.controller;

import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.response.ProjectCreateResponse;
import com.e102.ssarchive.project.dto.response.ProjectDetailResponse;
import com.e102.ssarchive.project.service.ProjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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

    @Operation(summary = "프로젝트 상세 조회 API", description = "프로젝트 id를 받아 프로젝트 상세 정보를 리턴합니다.")
    @GetMapping("/{projectUuid}")
    public ResponseEntity<?> searchProjectDetail(@PathVariable String projectUuid) {
        ProjectDetailResponse response = projectService.findProjectById(projectUuid);
        return ResponseEntity.ok(response);
    }

}
