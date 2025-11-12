// ⭐️ ssarchive/github/service/GithubServiceImpl.java

package com.e102.ssarchive.github.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.common.util.AesUtil;
import com.e102.ssarchive.github.dto.response.GithubRepoDetailResponse;
import com.e102.ssarchive.github.dto.response.GithubRepoNameResponse;
import com.e102.ssarchive.github.entity.MyProject;
import com.e102.ssarchive.github.repository.MyProjectRepository;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

@Slf4j
@Service
@RequiredArgsConstructor
public class GithubServiceImpl implements GithubService {

    @Qualifier("githubWebClient")
    private final WebClient githubWebClient; // ⭐️ 'webClient' -> 'githubWebClient'로 필드명 변경

    private final MyProjectRepository myProjectRepository;
    private final UserRepository userRepository;
    private final StringRedisTemplate redisTemplate;
    private final AesUtil aesUtil;

    /**
     * ⭐️ [신규] userUuid로 Redis에서 GitHub 토큰을 가져와 복호화하는 헬퍼 메서드
     */
    private String getDecryptedGithubToken(String userUuid) {
        String redisKey = "github:token:" + userUuid;
        String encryptedToken = redisTemplate.opsForValue().get(redisKey);

        if (encryptedToken == null || encryptedToken.isEmpty()) {
            log.warn("[GitHub] Redis에서 GitHub 토큰을 찾을 수 없음: userUuid={}", userUuid);
            // 이 토큰은 로그인 시 저장되므로, 없다는 것은 심각한 오류이거나 토큰이 만료된 것
            throw new BusinessException(ErrorCode.GITHUB_INVALID_TOKEN);
        }

        try {
            return aesUtil.decrypt(encryptedToken);
        } catch (Exception e) {
            log.error("[GitHub] GitHub 토큰 복호화 실패: userUuid={}", userUuid, e);
            throw new BusinessException(ErrorCode.GITHUB_INVALID_TOKEN);
        }
    }

    @Override
    @Transactional
    // ⭐️ 파라미터에서 githubToken 제거
    public List<GithubRepoNameResponse> getMyRepos(String userUuid) {
        log.info("[GitHub] 내 레포지토리 목록 조회 요청 for user: {}", userUuid);

        // ⭐️ 1. Redis에서 토큰 가져오기 (메서드 초입에서 수행)
        String githubToken = getDecryptedGithubToken(userUuid);

        User user = userRepository.findById(UUID.fromString(userUuid))
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));

        Set<Long> existingRepoIds = myProjectRepository.findRepoIdsByUserUuid(user.getUuid());
        log.info("[GitHub] User {} has {} existing repos in DB.", userUuid, existingRepoIds.size());

        List<GithubRepoNameResponse> allReposIncludingForks;
        try {
            // 3. (API) type=all로 모든 레포 (포크 포함) 호출
            allReposIncludingForks = githubWebClient.get() // ⭐️ 'webClient' -> 'githubWebClient'로 변경
                .uri("/user/repos?type=all&sort=updated")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken) // ⭐️ 가져온 토큰 사용
                .retrieve()
                .bodyToFlux(GithubRepoNameResponse.class)
                .collectList()
                .block();
        } catch (WebClientResponseException e) {
            log.error("GitHub API /user/repos 호출 실패: {}", e.getMessage());
            if (e.getStatusCode() == HttpStatus.UNAUTHORIZED) {
                // 토큰이 만료되었거나 유효하지 않음
                redisTemplate.delete("github:token:" + userUuid); // ⭐️ 만료된 토큰 Redis에서 삭제
                throw new BusinessException(ErrorCode.GITHUB_INVALID_TOKEN);
            }
            if (e.getStatusCode() == HttpStatus.FORBIDDEN) {
                throw new BusinessException(ErrorCode.GITHUB_FORBIDDEN);
            }
            throw new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR);
        }

        if (allReposIncludingForks == null || allReposIncludingForks.isEmpty()) {
            return List.of();
        }

        // ... (이하 로직 동일) ...
        List<GithubRepoNameResponse> githubRepos = allReposIncludingForks.stream()
            .filter(repo -> !repo.isFork())
            .toList();

        List<MyProject> newProjectsToSave = githubRepos.stream()
            .filter(repo -> !existingRepoIds.contains(repo.getRepoId()))
            .map(repoDto -> MyProject.builder()
                .user(user)
                .repoId(repoDto.getRepoId())
                .name(repoDto.getName())
                .build())
            .toList();

        if (!newProjectsToSave.isEmpty()) {
            myProjectRepository.saveAll(newProjectsToSave);
            log.info("[GitHub] Saved {} new (non-fork) repos to DB for user {}.", newProjectsToSave.size(), userUuid);
        }
        return githubRepos;
    }

    @Override
    // ⭐️ 파라미터에서 githubToken 제거
    public GithubRepoDetailResponse getRepoDetail(String userUuid, String owner, String repoName) {
        log.info("[GitHub] 레포지토리 상세 조회 요청: {}/{}", owner, repoName);

        // ⭐️ 1. Redis에서 토큰 가져오기
        String githubToken = getDecryptedGithubToken(userUuid);

        try {
            return githubWebClient.get() // ⭐️ 'webClient' -> 'githubWebClient'로 변경
                .uri("/repos/{owner}/{repoName}", owner, repoName)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken) // ⭐️ 가져온 토큰 사용
                .retrieve()
                .bodyToMono(GithubRepoDetailResponse.class)
                .block();
        } catch (WebClientResponseException e) {
            log.error("GitHub API /repos/{}/{} 호출 실패: {}", owner, repoName, e.getMessage());
            if (e.getStatusCode() == HttpStatus.NOT_FOUND) { // 404
                throw new BusinessException(ErrorCode.GITHUB_REPO_NOT_FOUND);
            }
            if (e.getStatusCode() == HttpStatus.UNAUTHORIZED) { // 401
                redisTemplate.delete("github:token:" + userUuid); // ⭐️ 만료된 토큰 Redis에서 삭제
                throw new BusinessException(ErrorCode.GITHUB_INVALID_TOKEN);
            }
            if (e.getStatusCode() == HttpStatus.FORBIDDEN) { // 403
                throw new BusinessException(ErrorCode.GITHUB_FORBIDDEN);
            }
            throw new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR);
        }
    }
}
