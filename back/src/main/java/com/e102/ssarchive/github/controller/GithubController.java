package com.e102.ssarchive.github.controller;

import com.e102.ssarchive.github.dto.response.GithubRepoDetailResponse;
import com.e102.ssarchive.github.dto.response.GithubRepoNameResponse;
import com.e102.ssarchive.github.service.GithubService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Tag(name = "GitHub", description = "GitHub API 연동 관련")
@SecurityRequirement(name = "bearerAuth")
@RestController
@RequestMapping("/github")
@RequiredArgsConstructor
public class GithubController {

    private final GithubService githubService;

    @Operation(summary = "내 GitHub 레포지토리 목록 조회 (및 DB 동기화)",
        description = "요청 헤더의 X-GitHub-Token을 사용하여 GitHub API에서 레포 '이름' 목록을 조회합니다. DB에 없는 레포는 `my_projects`에 자동으로 저장됩니다.")
    @GetMapping("/repos")
    public ResponseEntity<List<GithubRepoNameResponse>> getMyRepositories(
        @Parameter(hidden = true) Authentication authentication, // ⭐️ 우리 앱 인증
        @Parameter(description = "GitHub OAuth Token (PAT 또는 OAuth 토큰)", required = true)
        @RequestHeader("X-GitHub-Token") String githubToken
    ) {
        // ⭐️ 인증 객체에서 userUuid 추출
        String userUuid = authentication.getPrincipal().toString();
        List<GithubRepoNameResponse> repos = githubService.getMyRepos(userUuid, githubToken);
        return ResponseEntity.ok(repos);
    }

    @Operation(summary = "특정 GitHub 레포지토리 상세 조회",
        description = "요청 헤더의 X-GitHub-Token과 경로 변수를 사용하여 GitHub API에서 레포지토리 상세 정보를 조회합니다.")
    @GetMapping("/repos/{owner}/{repoName}")
    public ResponseEntity<GithubRepoDetailResponse> getRepositoryDetail(
        @Parameter(hidden = true) Authentication authentication, // ⭐️ 우리 앱 인증
        @Parameter(description = "GitHub OAuth Token (Private 레포 접근 시 필요)", required = true)
        @RequestHeader("X-GitHub-Token") String githubToken,
        @Parameter(description = "레포지토리 소유자 (e.g., 'E102-SSArchive')", required = true)
        @PathVariable String owner,
        @Parameter(description = "레포지토리 이름 (e.g., 'SSArchive-BE')", required = true)
        @PathVariable String repoName
    ) {
        // ⭐️ 인증 객체에서 userUuid 추출
        String userUuid = authentication.getPrincipal().toString();
        GithubRepoDetailResponse repoDetail = githubService.getRepoDetail(userUuid, githubToken, owner, repoName);
        return ResponseEntity.ok(repoDetail);
    }
}
