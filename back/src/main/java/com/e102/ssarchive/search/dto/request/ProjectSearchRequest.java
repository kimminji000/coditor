package com.e102.ssarchive.search.dto.request;

import java.util.List;

public record ProjectSearchRequest(
    List<TagChip> tags, // 태그 칩들
    String keyword, // 키워드 칩(0 ~ 1개)
    String sort,
    int page,
    int size
) {

    public record TagChip(String type, String name) {

    }
}
