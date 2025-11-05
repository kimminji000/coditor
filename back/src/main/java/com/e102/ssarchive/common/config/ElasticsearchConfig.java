package com.e102.ssarchive.common.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.elasticsearch.client.ClientConfiguration;
import org.springframework.data.elasticsearch.client.elc.ElasticsearchConfiguration;
import org.springframework.data.elasticsearch.repository.config.EnableElasticsearchRepositories;

import javax.net.ssl.SSLContext;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import java.security.cert.X509Certificate;

@Configuration
@EnableElasticsearchRepositories
public class ElasticsearchConfig extends ElasticsearchConfiguration {

    @Value("${spring.elasticsearch.uris}")
    private String elasticsearchUri;

    @Value("${spring.elasticsearch.username:}")
    private String username;

    @Value("${spring.elasticsearch.password:}")
    private String password;

    @Override
    public ClientConfiguration clientConfiguration() {
        // URI에서 프로토콜 제거하고 호스트:포트만 추출
        String hostAndPort = elasticsearchUri
            .replace("https://", "")
            .replace("http://", "");

        boolean usesSsl = elasticsearchUri.startsWith("https://");

        if (usesSsl) {
            if (username != null && !username.isEmpty()) {
                return ClientConfiguration.builder()
                    .connectedTo(hostAndPort)
                    .usingSsl(createTrustAllSslContext(), createTrustAllHostnameVerifier())
                    .withBasicAuth(username, password)
                    .build();
            } else {
                return ClientConfiguration.builder()
                    .connectedTo(hostAndPort)
                    .usingSsl(createTrustAllSslContext(), createTrustAllHostnameVerifier())
                    .build();
            }
        } else {
            if (username != null && !username.isEmpty()) {
                return ClientConfiguration.builder()
                    .connectedTo(hostAndPort)
                    .withBasicAuth(username, password)
                    .build();
            } else {
                return ClientConfiguration.builder()
                    .connectedTo(hostAndPort)
                    .build();
            }
        }
    }

    private javax.net.ssl.HostnameVerifier createTrustAllHostnameVerifier() {
        return (hostname, session) -> true;
    }

    private SSLContext createTrustAllSslContext() {
        try {
            SSLContext sslContext = SSLContext.getInstance("TLS");
            sslContext.init(null, new TrustManager[]{new X509TrustManager() {
                public X509Certificate[] getAcceptedIssuers() {
                    return new X509Certificate[0];
                }
                public void checkClientTrusted(X509Certificate[] certs, String authType) {
                }
                public void checkServerTrusted(X509Certificate[] certs, String authType) {
                }
            }}, new java.security.SecureRandom());
            return sslContext;
        } catch (Exception e) {
            throw new RuntimeException("Failed to create SSL context", e);
        }
    }
}
