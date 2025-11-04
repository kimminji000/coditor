package com.e102.ssarchive.idea.controller;

import com.e102.ssarchive.idea.dto.request.IdeaCreateRequest;
import com.e102.ssarchive.idea.dto.response.IdeaDetailResponse;
import com.e102.ssarchive.idea.service.IdeaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Idea", description = "아이디어 구상 관련 API")
@RestController
@RequestMapping("/ideas")
@RequiredArgsConstructor
public class IdeaController {

    private final IdeaService ideaService;

    @Operation(summary = "아이디어 생성 (AI 분석)", description = "아이디어 설명(필수)과 제목(선택)을 받아 AI 서버로 분석을 요청하고, 결과를 DB와 캐시에 저장합니다. 201 Created와 Location 헤더를 반환합니다.")
    @PostMapping
    public ResponseEntity<Void> createIdea(
        @Valid @RequestBody IdeaCreateRequest createRequest,
        @Parameter(hidden = true) Authentication authentication
    ) {
        String userUuid = authentication.getPrincipal().toString();

        UUID newIdeaUuid = ideaService.createIdea(userUuid, createRequest);

        URI location = URI.create("/ideas/" + newIdeaUuid.toString());

        return ResponseEntity.created(location).build();
    }
    
    @Operation(summary = "아이디어 상세 조회", description = "아이디어의 상세 정보 (기본 정보, 유사 프로젝트 UUID 목록, 피드백)를 조회합니다.")
    @GetMapping("/{ideaUuid}")
    public ResponseEntity<IdeaDetailResponse> getIdeaDetail(
        @Parameter(description = "조회할 아이디어의 UUID") @PathVariable UUID ideaUuid,
        @Parameter(hidden = true) Authentication authentication
    ) {
        String userUuid = authentication.getPrincipal().toString();
        IdeaDetailResponse response = ideaService.getIdeaDetail(userUuid, ideaUuid);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "아이디어 삭제", description = "본인이 작성한 아이디어를 삭제합니다.")
    @DeleteMapping("/{ideaUuid}")
    public ResponseEntity<Void> deleteIdea(
        @Parameter(description = "삭제할 아이디어의 UUID") @PathVariable UUID ideaUuid,
        @Parameter(hidden = true) Authentication authentication
    ) {
        String userUuid = authentication.getPrincipal().toString();
        ideaService.deleteIdea(userUuid, ideaUuid);
        return ResponseEntity.ok().build();
    }
}
