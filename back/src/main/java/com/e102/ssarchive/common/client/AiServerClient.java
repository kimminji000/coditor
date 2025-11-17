package com.e102.ssarchive.common.client;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.common.util.WebClientUtil;
import com.e102.ssarchive.conversation.dto.common.ConversationContent;
import com.e102.ssarchive.conversation.dto.request.ConversationAiServerRequest;
import com.e102.ssarchive.idea.dto.ai.AiIdeaRequest;
import com.e102.ssarchive.idea.dto.ai.AiIdeaResponse;
import com.e102.ssarchive.project.dto.common.AiSimilarProjectResponse;
import com.e102.ssarchive.tag.dto.request.TagDescriptionRequest;
import com.e102.ssarchive.tag.dto.response.TagDescriptionResponse;
import java.util.AbstractMap;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Slf4j
@Component
@RequiredArgsConstructor
public class AiServerClient {

  private final WebClientUtil webClientUtil;

  private static final String TAG_DESCRIPTION_URL = "/tags";
  private static final String IDEA_ANALYSIS_URL = "/ideas/feedback";
  private static final String SIMILAR_PROJECTS_URL_TEMPLATE = "/projects/%s/similar";
  private static final String CHAT_URL = "/chats";
  private static final String USER_ANALYZE_URL_TEMPLATE = "/user-analyze/%s";
  private static final String USER_PORTFOLIO_URL_TEMPLATE = "/portfolio/%s";

  /**
   * AI 서버에 아이디어 분석을 비동기로 요청합니다.
   *
   * @param request 아이디어 제목/설명
   * @return 아이디어 분석 응답 Mono
   */
  public Mono<AiIdeaResponse> getIdeaAnalysis(AiIdeaRequest request) {
    log.info("[AI Server] 아이디어 분석 요청: title={}", request.getTitle());

    return webClientUtil
        .post(IDEA_ANALYSIS_URL, request, AiIdeaResponse.class)
        .doOnSuccess(response -> {
          if (response == null) {
            log.error("[AI Server] 아이디어 분석 응답이 null입니다.");
          } else {
            log.info("[AI Server] 아이디어 분석 응답: title={}", response.getIdea().getTitle());
          }
        })
        .doOnError(
            error -> log.error("[AI Server] 아이디어 분석 요청 실패: {}", request.getContent(), error));
  }

  /**
   * AI 서버에 태그 설명을 비동기로 요청합니다.
   *
   * @param tagName 설명을 요청할 태그 이름
   * @return 태그 설명 응답 Mono
   */
  public Mono<TagDescriptionResponse> getTagDescription(String tagName) {
    TagDescriptionRequest request = TagDescriptionRequest.builder()
        .tag(tagName)
        .build();

    log.info("[AI Server] 태그 설명 요청: {}", tagName);

    return webClientUtil
        .post(TAG_DESCRIPTION_URL, request, TagDescriptionResponse.class)
        .doOnSuccess(response -> {
          if (response == null) {
            log.error("[AI Server] 응답이 null입니다: {}", tagName);
          } else {
            log.info("[AI Server] 태그 설명 응답: {} - {}", tagName, response.getDescription());
          }
        })
        .doOnError(error -> log.error("[AI Server] 태그 설명 요청 실패: {}", tagName, error));
  }

  /**
   * 여러 태그에 대한 설명을 병렬로 일괄 요청합니다. 실패한 태그는 null로 저장되어 계속 진행됩니다.
   *
   * @param tagNames 설명을 요청할 태그 이름 목록
   * @return 태그 이름 -> 설명 매핑 (실패 시 null)
   */
  public Map<String, String> getTagDescriptions(Set<String> tagNames) {
    if (tagNames == null || tagNames.isEmpty()) {
      return new HashMap<>();
    }

    log.info("[AI Server] {} 개의 태그 설명 요청 시작", tagNames.size());

    Map<String, String> descriptions = Flux.fromIterable(tagNames)
        .flatMap(tagName ->
                getTagDescription(tagName)
                    .map(response -> new AbstractMap.SimpleEntry<>(tagName, response.getDescription()))
                    .onErrorResume(error -> {
                      log.warn("[AI Server] 태그 설명 요청 실패 (계속 진행): name={}", tagName, error);
                      return Mono.just(new AbstractMap.SimpleEntry<>(tagName, (String) null)); // 69번째 줄
                    })
            , 5 // 동시 요청을 5개로 제한
        )
        .collectMap(Map.Entry::getKey, Map.Entry::getValue)
        .block();

    log.info("[AI Server] {} 개의 태그 설명 병렬 요청 완료", tagNames.size());

    return descriptions != null ? descriptions : new HashMap<>();
  }

  public Mono<AiSimilarProjectResponse> getSimilarProjectList(UUID projectUuid) {
    log.info("[AI Server] project uuid: {} 에 대한 유사 프로젝트 유청 시작", projectUuid);
    String uri = String.format(SIMILAR_PROJECTS_URL_TEMPLATE, projectUuid.toString());
    return webClientUtil.get(uri, AiSimilarProjectResponse.class)
        .doOnSubscribe(subscription ->
            log.info("[AI Server] project uuid: {} 에 대한 유사 프로젝트 요청 시작", projectUuid)
        );
  }

  public Mono<ConversationContent> getChatResponse(ConversationAiServerRequest request) {
    log.info("[AI Server] 채팅 답변 요청 시작");
    return webClientUtil.post(CHAT_URL, request, ConversationContent.class)
        .flatMap(response -> {
          // 200 OK로 왔지만, body가 "null"이거나 객체로 변환 시 null인 경우
          if (response == null) {
            log.error("[AI Server] 챗봇 응답이 null (onNext(null))입니다: {}", request.getContent());
            return Mono.error(new BusinessException(ErrorCode.AI_EMPTY_RESPONSE));
          }
          return Mono.just(response);
        })
        .doOnSuccess(response -> {
          log.info("[AI Server] 챗봇 응답: {} - {}", request.getContent(), response.getContent());
        })
        .doOnError(error -> log.error("[AI Server] 채팅 응답 요청 실패: {}", request.getContent(), error));
  }

  /**
   * AI 서버에 신규 사용자 분석을 비동기로 요청합니다.
   *
   * @param userUuid 사용자 UUID
   * @return 비동기 요청 Mono (응답 무시)
   */
  public Mono<Void> analyzeNewUser(String userUuid) {
    String uri = String.format(USER_ANALYZE_URL_TEMPLATE, userUuid);
    log.info("[AI Server] 신규 사용자 분석 요청: userUuid={}", userUuid);

    return webClientUtil.post(uri, Void.class)
        .doOnSuccess(response -> {
          log.info("[AI Server] 신규 사용자 분석 요청 성공: userUuid={}", userUuid);
        })
        .doOnError(error -> {
          log.error("[AI Server] 신규 사용자 분석 요청 실패: userUuid={}", userUuid, error);
        })
        .onErrorResume(error -> {
          // 에러가 발생해도 무시하고 계속 진행
          log.warn("[AI Server] 신규 사용자 분석 요청 실패 (계속 진행): userUuid={}", userUuid);
          return Mono.empty();
        });
  }

  public Mono<Void> createUserPortFolio(String userUuid) {
    String uri = String.format(USER_PORTFOLIO_URL_TEMPLATE, userUuid);
    log.info("[AI Server] 신규 사용자 포트폴리오 생성 요청: userUuid={}", userUuid);

    return webClientUtil.post(uri, Void.class)
        .doOnSuccess(response -> {
          log.info("[AI Server] 신규 사용자 포트폴리오 생성 요청 성공: userUuid={}", userUuid);
        })
        .doOnError(error -> {
          log.error("[AI Server] 신규 사용자 포트폴리오 생성 요청 실패: userUuid={}", userUuid, error);
        })
        .onErrorResume(error -> {
          // 에러가 발생해도 무시하고 계속 진행
          log.warn("[AI Server] 신규 사용자 포트폴리오 생성 요청 실패 (계속 진행): userUuid={}", userUuid);
          return Mono.empty();
        });
  }
}
