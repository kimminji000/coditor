package com.e102.ssarchive.github.service;

import com.e102.ssarchive.github.dto.response.GithubRepoDetailResponse;
import com.e102.ssarchive.github.dto.response.GithubRepoNameResponse;
import java.util.List;

public interface GithubService {

    /**
     * GitHub 토큰을 사용하여 인증된 사용자의 레포지토리 목록(이름)을 조회합니다.
     * DB에 없는 레포는 `my_projects` 테이블에 새로 저장합니다.
     * @param userUuid 우리 앱의 사용자 UUID
     * @param githubToken GitHub OAuth 액세스 토큰
     * @return 레포지토리 이름 목록
     */
    List<GithubRepoNameResponse> getMyRepos(String userUuid, String githubToken);

    /**
     * GitHub 토큰을 사용하여 특정 레포지토리의 상세 정보를 조회합니다.
     * @param userUuid 우리 앱의 사용자 UUID
     * @param githubToken GitHub OAuth 액세스 토큰 (Private 레포 접근 시 필요)
     * @param owner 레포지토리 소유자
     * @param repoName 레포지토리 이름
     * @return 레포지토리 상세 정보
     */
    GithubRepoDetailResponse getRepoDetail(String userUuid, String githubToken, String owner, String repoName);
}
