package com.e102.ssarchive.tag.dto.response;

import java.util.Map;
import lombok.Builder;
import lombok.Getter;

/**
 * 태그 개수 통계 (전체, 타입별)를 담는 DTO
 */
@Getter
@Builder
public class TagCountStats {
    private Long total; // 전체 태그 개수
    private Map<String, Long> byType; // 타입별 개수 (e.g., {"TECH": 10, "DOMAIN": 5})
}
