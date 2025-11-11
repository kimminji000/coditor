package com.e102.ssarchive.github.dto.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 레포지토리 상세 조회 시 (프론트엔드 요청에 따라 확장된 버전)
 */
@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true) // ⭐️ 응답은 70개가 넘으므로, 모르는 필드는 반드시 무시
public class GithubRepoDetailResponse {

    // --- 1. 기본 정보 ---
    @JsonProperty("id")
    private Long repoId; // ⭐️ 추가 (DB의 repoId와 동일)

    @JsonProperty("name")
    private String name;

    @JsonProperty("full_name")
    private String fullName;

    @JsonProperty("description")
    private String description;

    @JsonProperty("html_url")
    private String htmlUrl;

    @JsonProperty("homepage")
    private String homepage; // ⭐️ 추가 (프로젝트 홈페이지)

    @JsonProperty("private")
    private boolean isPrivate; // ⭐️ 추가 (private 여부)

    @JsonProperty("fork")
    private boolean isFork; // ⭐️ 추가 (포크된 레포인지)

    @JsonProperty("archived")
    private boolean isArchived; // ⭐️ 추가 (아카이브 여부)

    @JsonProperty("visibility")
    private String visibility; // ⭐️ 추가 ("public", "private" 등)

    // --- 2. 통계 정보 (Counts) ---
    @JsonProperty("stargazers_count")
    private Integer stars;

    @JsonProperty("forks_count")
    private Integer forks;

    @JsonProperty("watchers_count")
    private Integer watchers; // ⭐️ 추가

    @JsonProperty("open_issues_count")
    private Integer openIssues; // ⭐️ 추가

    // --- 3. 상세 정보 ---
    @JsonProperty("language")
    private String language;

    @JsonProperty("default_branch")
    private String defaultBranch; // ⭐️ 추가 (e.g., "main")

    @JsonProperty("topics")
    private List<String> topics; // ⭐️ 추가 (태그로 활용 가능)

    @JsonProperty("license")
    private License license; // ⭐️ 추가 (Nested DTO)

    // --- 4. 날짜 정보 (Timestamps) ---
    @JsonProperty("created_at")
    private LocalDateTime createdAt; // ⭐️ 추가 (Jackson이 자동 변환)

    @JsonProperty("updated_at")
    private LocalDateTime updatedAt; // ⭐️ 추가

    @JsonProperty("pushed_at")
    private LocalDateTime pushedAt; // ⭐️ 추가 (최종 푸시 시점)

    // --- 5. 소유자 정보 ---
    @JsonProperty("owner")
    private Owner owner;

    /**
     * 중첩 DTO: 소유자 정보
     */
    @Data
    @NoArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Owner {
        @JsonProperty("login")
        private String login;

        @JsonProperty("avatar_url")
        private String avatarUrl; // ⭐️ 추가 (소유자 프로필 이미지)
    }

    /**
     * 중첩 DTO: 라이선스 정보
     */
    @Data
    @NoArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class License { // ⭐️ 신규 추가
        @JsonProperty("name")
        private String name; // e.g., "MIT License"

        @JsonProperty("spdx_id")
        private String spdxId; // e.g., "MIT"
    }
}
