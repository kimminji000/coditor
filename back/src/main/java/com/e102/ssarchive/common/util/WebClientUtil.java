package com.e102.ssarchive.common.util;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Slf4j
@Component
@RequiredArgsConstructor
public class WebClientUtil {

  private final WebClient webClient;

  public <T> Mono<T> get(String url, Class<T> responseDtoClass) {
    return webClient.method(HttpMethod.GET)
        .uri(url)
        .retrieve()
        .onStatus(httpStatus -> httpStatus.is4xxClientError(), clientResponse ->
            Mono.error(new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR)))
        .onStatus(httpStatus -> httpStatus.is5xxServerError(), clientResponse ->
            Mono.error(new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR)))
        .bodyToMono(responseDtoClass);
  }

  public <T, V> Mono<T> post(String url, V requestDto, Class<T> responseDtoClass) {
    return webClient.method(HttpMethod.POST)
        .uri(uriBuilder -> {
          var uri = uriBuilder.path(url).build();
          log.info("[WebClient POST] 요청 Body: {}", requestDto);
          return uri;
        })
        .bodyValue(requestDto)
        .retrieve()
        .onStatus(httpStatus -> httpStatus.is4xxClientError(), clientResponse -> {
          log.error("[WebClient POST] 4xx 에러 발생: {}", clientResponse.statusCode());
          return clientResponse.bodyToMono(String.class)
              .doOnNext(body -> log.error("[WebClient POST] 에러 응답 Body: {}", body))
              .then(Mono.error(new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR)));
        })
        .onStatus(httpStatus -> httpStatus.is5xxServerError(), clientResponse -> {
          log.error("[WebClient POST] 5xx 에러 발생: {}", clientResponse.statusCode());
          return clientResponse.bodyToMono(String.class)
              .doOnNext(body -> log.error("[WebClient POST] 에러 응답 Body: {}", body))
              .then(Mono.error(new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR)));
        })
        .bodyToMono(responseDtoClass)
        .doOnSuccess(response -> log.info("[WebClient POST] 응답 성공: {}", response))
        .doOnError(error -> log.error("[WebClient POST] 요청 실패", error));
  }

  public <T> Mono<T> post(String url, Class<T> responseDtoClass) {
    // requestDto를 받지 않는 오버로딩 메서드
    return webClient.method(HttpMethod.POST)
        .uri(url)
        .retrieve()
        .onStatus(httpStatus -> httpStatus.is4xxClientError(), clientResponse -> {
          log.error("[WebClient POST] 4xx 에러 발생: {}", clientResponse.statusCode());
          return clientResponse.bodyToMono(String.class)
              .doOnNext(body -> log.error("[WebClient POST] 에러 응답 Body: {}", body))
              .then(Mono.error(new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR)));
        })
        .onStatus(httpStatus -> httpStatus.is5xxServerError(), clientResponse -> {
          log.error("[WebClient POST] 5xx 에러 발생: {}", clientResponse.statusCode());
          return clientResponse.bodyToMono(String.class)
              .doOnNext(body -> log.error("[WebClient POST] 에러 응답 Body: {}", body))
              .then(Mono.error(new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR)));
        })
        .bodyToMono(responseDtoClass)
        .doOnSuccess(response -> log.info("[WebClient POST] 응답 성공: {}", response))
        .doOnError(error -> log.error("[WebClient POST] 요청 실패", error));
  }
}
