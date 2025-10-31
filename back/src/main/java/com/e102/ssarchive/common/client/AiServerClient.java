package com.e102.ssarchive.common.client;

import com.e102.ssarchive.common.util.WebClientUtil;
import com.e102.ssarchive.tag.dto.request.TagDescriptionRequest;
import com.e102.ssarchive.tag.dto.response.TagDescriptionResponse;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class AiServerClient {

    private final WebClientUtil webClientUtil;

    private static final String TAG_DESCRIPTION_URL = "/tags/";

    /**
     * AI 서버에 태그 설명을 요청합니다.
     *
     * @param tagName 설명을 요청할 태그 이름
     * @return 태그 설명 응답 (동기 처리)
     */
    public TagDescriptionResponse getTagDescription(String tagName) {
        TagDescriptionRequest request = TagDescriptionRequest.builder()
                .tag(tagName)
                .build();

        log.info("[AI Server] 태그 설명 요청: {}", tagName);

        try {
            TagDescriptionResponse response = webClientUtil
                    .post(TAG_DESCRIPTION_URL, request, TagDescriptionResponse.class)
                    .block();

            if (response == null) {
                log.error("[AI Server] 응답이 null입니다: {}", tagName);
                throw new RuntimeException("AI 서버 응답이 null입니다: " + tagName);
            }

            log.info("[AI Server] 태그 설명 응답: {} - {}", tagName, response.getDescription());
            return response;

        } catch (Exception e) {
            log.error("[AI Server] 태그 설명 요청 실패: {}", tagName, e);
            throw e;
        }
    }

    /**
     * 여러 태그에 대한 설명을 일괄 요청합니다.
     * 실패한 태그는 null로 저장되어 계속 진행됩니다.
     *
     * @param tagNames 설명을 요청할 태그 이름 목록
     * @return 태그 이름 -> 설명 매핑 (실패 시 null)
     */
    public Map<String, String> getTagDescriptions(Set<String> tagNames) {
        Map<String, String> descriptions = new HashMap<>();

        for (String tagName : tagNames) {
            try {
                TagDescriptionResponse response = getTagDescription(tagName);
                descriptions.put(tagName, response.getDescription());
                log.info("[AI Server] 신규 태그 AI 호출 성공: {}", tagName);
            } catch (Exception e) {
                log.warn("[AI Server] 태그 설명 요청 실패 (계속 진행): name={}", tagName, e);
                descriptions.put(tagName, null);
            }
        }

        return descriptions;
    }
}