package com.e102.ssarchive.github.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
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
    private final WebClient webClient;

    private final MyProjectRepository myProjectRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public List<GithubRepoNameResponse> getMyRepos(String userUuid, String githubToken) {
        log.info("[GitHub] 내 레포지토리 목록 조회 요청 for user: {}", userUuid);

        User user = userRepository.findById(UUID.fromString(userUuid))
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));

        Set<Long> existingRepoIds = myProjectRepository.findRepoIdsByUserUuid(user.getUuid());
        log.info("[GitHub] User {} has {} existing repos in DB.", userUuid, existingRepoIds.size());

        List<GithubRepoNameResponse> allReposIncludingForks;
        try {
            // 3. (API) type=all로 모든 레포 (포크 포함) 호출
            allReposIncludingForks = webClient.get()
                .uri("/user/repos?type=all&sort=updated")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken)
                .retrieve()
                .bodyToFlux(GithubRepoNameResponse.class)
                .collectList()
                .block();
        } catch (WebClientResponseException e) {
            log.error("GitHub API /user/repos 호출 실패: {}", e.getMessage());
            if (e.getStatusCode() == HttpStatus.UNAUTHORIZED) {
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

        // ⭐️ 4. (Logic) ⭐️
        // ⭐️ API 응답 중 'isFork == false' 인 (포크가 아닌) 레포만 필터링 ⭐️
        List<GithubRepoNameResponse> githubRepos = allReposIncludingForks.stream()
            .filter(repo -> !repo.isFork()) // ⭐️ 포크된 레포 제외
            .toList();

        // 5. (Logic) 필터링된 목록 중에서 DB에 없는 새로운 레포만 필터링
        List<MyProject> newProjectsToSave = githubRepos.stream()
            .filter(repo -> !existingRepoIds.contains(repo.getRepoId()))
            .map(repoDto -> MyProject.builder()
                .user(user)
                .repoId(repoDto.getRepoId())
                .name(repoDto.getName())
                .build())
            .toList();

        // 6. (DB) 새로운 레포가 있으면 일괄 저장
        if (!newProjectsToSave.isEmpty()) {
            myProjectRepository.saveAll(newProjectsToSave);
            log.info("[GitHub] Saved {} new (non-fork) repos to DB for user {}.", newProjectsToSave.size(), userUuid);
        }

        // 7. (Return) ⭐️ 포크가 제외된 최종 목록 ⭐️을 클라이언트에 반환
        return githubRepos;
    }

    @Override
    public GithubRepoDetailResponse getRepoDetail(String userUuid, String githubToken, String owner, String repoName) {
        log.info("[GitHub] 레포지토리 상세 조회 요청: {}/{}", owner, repoName);
        // (userUuid는 추후 권한 체크 등에 활용 가능)

        try {
            return webClient.get()
                .uri("/repos/{owner}/{repoName}", owner, repoName)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken)
                .retrieve()
                .bodyToMono(GithubRepoDetailResponse.class)
                .block();
        } catch (WebClientResponseException e) {
            log.error("GitHub API /repos/{}/{} 호출 실패: {}", owner, repoName, e.getMessage());
            if (e.getStatusCode() == HttpStatus.NOT_FOUND) { // 404
                throw new BusinessException(ErrorCode.GITHUB_REPO_NOT_FOUND);
            }
            if (e.getStatusCode() == HttpStatus.UNAUTHORIZED) { // 401
                throw new BusinessException(ErrorCode.GITHUB_INVALID_TOKEN);
            }
            if (e.getStatusCode() == HttpStatus.FORBIDDEN) { // 403
                throw new BusinessException(ErrorCode.GITHUB_FORBIDDEN);
            }
            throw new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR);
        }
    }
}
