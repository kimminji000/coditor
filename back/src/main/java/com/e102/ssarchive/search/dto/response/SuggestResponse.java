package com.e102.ssarchive.search.dto.response;

import java.util.List;

public record SuggestResponse(
    String prefix,
    List<String> candidates
) {

}
