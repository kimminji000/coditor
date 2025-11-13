package com.e102.ssarchive.search.dto.response;

// src/main/java/com/e102/ssarchive/search/dto/SearchHitDto.java

import java.util.List;
import java.util.Map;

public record SearchHit(
    String id,
    String docType,
    String title,
    String summary,
    String tagType,         // 태그 문서 전용
    List<String> tagsFlat,  // 프로젝트 전용
    Double popularity,
    Map<String, List<String>> highlight
) {}

