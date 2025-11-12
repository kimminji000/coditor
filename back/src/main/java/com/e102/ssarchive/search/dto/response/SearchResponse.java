package com.e102.ssarchive.search.dto.response;

import java.util.List;

public record SearchResponse(
    String query,
    List<String> suggestions,    // did-you-mean
    List<String> relatedTags,    // 집계 결과
    List<SearchHit> items,
    long total
) {

}
