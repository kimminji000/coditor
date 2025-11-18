package com.e102.ssarchive.github.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.common.util.AesUtil;
import com.e102.ssarchive.github.dto.response.GithubEventDto;
import com.e102.ssarchive.github.dto.response.GithubRepoDetailResponse;
import com.e102.ssarchive.github.dto.response.GithubRepoListResponse;
import com.e102.ssarchive.github.dto.response.GithubRepoNameResponse;
import com.e102.ssarchive.github.entity.MyProject;
import com.e102.ssarchive.github.repository.MyProjectRepository;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import java.util.Objects;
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
  private final WebClient githubWebClient;

  private final MyProjectRepository myProjectRepository;
  private final UserRepository userRepository;
  private final StringRedisTemplate redisTemplate;
  private final AesUtil aesUtil;

  private String getDecryptedGithubToken(String userUuid) {
    String redisKey = "github:token:" + userUuid;
    String encryptedToken = redisTemplate.opsForValue().get(redisKey);

    if (encryptedToken == null || encryptedToken.isEmpty()) {
      log.warn("[GitHub] Redis에서 GitHub 토큰을 찾을 수 없음: userUuid={}", userUuid);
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
  public GithubRepoListResponse getMyRepos(String userUuid) {
    log.info("[GitHub] 내 레포지토리 목록 조회 요청 for user: {}", userUuid);

    String githubToken = getDecryptedGithubToken(userUuid);

    User user = userRepository.findById(UUID.fromString(userUuid))
        .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));

    Set<Long> existingRepoIds = myProjectRepository.findRepoIdsByUserUuid(user.getUuid());
    log.info("[GitHub] User {} has {} existing repos in DB.", userUuid, existingRepoIds.size());

    List<GithubRepoNameResponse> allReposIncludingForks;
    try {
      allReposIncludingForks = githubWebClient.get()
          .uri("/user/repos?type=all&sort=updated")
          .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken)
          .retrieve()
          .bodyToFlux(GithubRepoNameResponse.class)
          .collectList()
          .block();
    } catch (WebClientResponseException e) {
      log.error("GitHub API /user/repos 호출 실패: {}", e.getMessage());
      if (e.getStatusCode() == HttpStatus.UNAUTHORIZED) {
        redisTemplate.delete("github:token:" + userUuid);
        throw new BusinessException(ErrorCode.GITHUB_INVALID_TOKEN);
      }
      if (e.getStatusCode() == HttpStatus.FORBIDDEN) {
        throw new BusinessException(ErrorCode.GITHUB_FORBIDDEN);
      }
      throw new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR);
    }

    if (allReposIncludingForks == null) {
      return GithubRepoListResponse.of(List.of());
    }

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
      log.info("[GitHub] Saved {} new (non-fork) repos to DB for user {}.",
          newProjectsToSave.size(), userUuid);
    }

    // DTO로 감싸서 반환
    return GithubRepoListResponse.of(githubRepos);
  }

  @Override
  public GithubRepoDetailResponse getRepoDetail(String userUuid, String owner, String repoName) {
    log.info("[GitHub] 레포지토리 상세 조회 요청: {}/{}", owner, repoName);

    String githubToken = getDecryptedGithubToken(userUuid);

    try {
      return githubWebClient.get()
          .uri("/repos/{owner}/{repoName}", owner, repoName)
          .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken)
          .retrieve()
          .bodyToMono(GithubRepoDetailResponse.class)
          .block();
    } catch (WebClientResponseException e) {
      log.error("GitHub API /repos/{}/{} 호출 실패: {}", owner, repoName, e.getMessage());
      if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
        throw new BusinessException(ErrorCode.GITHUB_REPO_NOT_FOUND);
      }
      if (e.getStatusCode() == HttpStatus.UNAUTHORIZED) {
        redisTemplate.delete("github:token:" + userUuid);
        throw new BusinessException(ErrorCode.GITHUB_INVALID_TOKEN);
      }
      if (e.getStatusCode() == HttpStatus.FORBIDDEN) {
        throw new BusinessException(ErrorCode.GITHUB_FORBIDDEN);
      }
      throw new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR);
    }
  }

  @Override
  public int getTodayCommitCount(String githubId, String userUuid) {
    // 한국 시간 기준 오늘 날짜
    ZoneId kstZone = ZoneId.of("Asia/Seoul");
    LocalDate todayKst = LocalDate.now(kstZone);
    String githubToken = getDecryptedGithubToken(userUuid);

    try {
      // WebClient로 API 호출 (비동기 스트림 처리)
      Integer commitCount = githubWebClient.get()
          .uri("/users/{username}/events", githubId) // 엔드포인트: /users/{유저명}/events
          .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken) // 토큰 필수 (Rate Limit 방지)
          .retrieve()
          .bodyToFlux(GithubEventDto.class)
          // 오늘 생성한 커밋 필터링
          .filter(event -> "PushEvent".equals(event.getType())) // PushEvent만 골라냄
          .filter(event -> {
            LocalDate eventDateKst = event.getCreatedAt()
                .withZoneSameInstant(kstZone)
                .toLocalDate();
            return todayKst.isEqual(eventDateKst);
          })
          .map(event -> event.getPayload().getSize())
          .reduce(0, Integer::sum)
          .block();

      return Objects.requireNonNullElse(commitCount, 0);

    } catch (Exception e) {
      log.error("GitHub API 호출 중 오류 발생: {}", e.getMessage());
      // 오류 발생 시 0을 반환하거나, 예외를 던져서 컨트롤러에서 처리
      return 0;
    }
  }
}
