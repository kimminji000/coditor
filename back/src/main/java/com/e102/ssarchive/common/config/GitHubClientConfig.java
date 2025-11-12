package com.e102.ssarchive.common.config;

import io.netty.channel.ChannelOption;
import io.netty.handler.timeout.ReadTimeoutHandler;
import java.time.Duration;
import java.util.concurrent.TimeUnit;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.http.client.reactive.ReactorClientHttpConnector;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.util.DefaultUriBuilderFactory;
import reactor.netty.http.client.HttpClient;

@Slf4j
@Configuration
public class GitHubClientConfig {

    private static final String GITHUB_BASE_URL = "https://api.github.com";

    /**
     * GitHub API 연동을 위한 전용 WebClient Bean
     */
    @Bean
    @Qualifier("githubWebClient") // "githubWebClient" 라는 이름으로 Bean을 등록
    public WebClient githubWebClient() {
        DefaultUriBuilderFactory factory = new DefaultUriBuilderFactory(GITHUB_BASE_URL);
        factory.setEncodingMode(DefaultUriBuilderFactory.EncodingMode.URI_COMPONENT);

        HttpClient httpClient = HttpClient.create()
            .option(ChannelOption.CONNECT_TIMEOUT_MILLIS, 5000) // 5초
            .responseTimeout(Duration.ofSeconds(10)) // 10초
            .doOnConnected(conn -> conn
                .addHandlerLast(new ReadTimeoutHandler(10, TimeUnit.SECONDS))
            );

        return WebClient.builder()
            .uriBuilderFactory(factory)
            .clientConnector(new ReactorClientHttpConnector(httpClient))
            // GitHub API v3 공식 헤더 적용
            .defaultHeader(HttpHeaders.ACCEPT, "application/vnd.github.v3+json")
            .build();
    }
}
