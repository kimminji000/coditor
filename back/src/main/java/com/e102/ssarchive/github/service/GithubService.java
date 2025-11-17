package com.e102.ssarchive.github.service;

import com.e102.ssarchive.github.dto.response.GithubRepoDetailResponse;
import com.e102.ssarchive.github.dto.response.GithubRepoListResponse;

public interface GithubService {

  /**
   * GitHub 토큰을 사용하여 인증된 사용자의 레포지토리 목록(이름)을 조회합니다. (내부적으로 Redis에 저장된 토큰을 사용) DB에 없는 레포는
   * `my_projects` 테이블에 새로 저장합니다.
   *
   * @param userUuid 우리 앱의 사용자 UUID
   * @return 레포지토리 개수와 이름 목록을 담은 응답
   */
  GithubRepoListResponse getMyRepos(String userUuid);

  /**
   * GitHub 토큰을 사용하여 특정 레포지토리의 상세 정보를 조회합니다. (내부적으로 Redis에 저장된 토큰을 사용)
   *
   * @param userUuid 우리 앱의 사용자 UUID
   * @param owner    레포지토리 소유자
   * @param repoName 레포지토리 이름
   * @return 레포지토리 상세 정보
   */
  GithubRepoDetailResponse getRepoDetail(String userUuid, String owner, String repoName);

  int getTodayCommitCount(String githubId, String githubToken);

}
