package com.e102.ssarchive.search.dto.request;

import java.util.List;

public record SearchRequest(
    String query,
    Integer page,
    Integer size,
    List<String> docTypes, // ["project","tag"]
    String sort // relevance, popularity 기준, 기본값은 relevance
) {

}
