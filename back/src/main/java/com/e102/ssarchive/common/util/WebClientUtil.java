package com.e102.ssarchive.common.util;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Component
@RequiredArgsConstructor
public class WebClientUtil {
    private final WebClient webClient;

    public <T> Mono<T> get(String url, Class<T> responseDtoClass) {
        return webClient.method(HttpMethod.GET)
                .uri(url)
                .retrieve()
                .onStatus(httpStatus -> httpStatus.is4xxClientError(),clientResponse ->
                    Mono.error(new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR)))
                .onStatus(httpStatus -> httpStatus.is5xxServerError(),clientResponse ->
                    Mono.error(new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR)))
                .bodyToMono(responseDtoClass);
    }

    public <T, V> Mono<T> post(String url, V requestDto, Class<T> responseDtoClass) {
        return webClient.method(HttpMethod.POST)
                .uri(url)
                .bodyValue(requestDto)
                .retrieve()
                .onStatus(httpStatus -> httpStatus.is4xxClientError(),clientResponse ->
                    Mono.error(new BusinessException(ErrorCode.WEBCLIENT_CLIENT_ERROR)))
                .onStatus(httpStatus -> httpStatus.is5xxServerError(),clientResponse ->
                    Mono.error(new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR)))
                .bodyToMono(responseDtoClass);
    }
}
