package com.e102.ssarchive.search.dto.response;

import java.util.List;

public record ProjectSearchResponse(
    List<Item> items,
    long total
) {

    public record Item(
        String id,
        String title,
        String summary,
        Integer ordinalNum,
        String track,
        List<Tag> tags,
        Integer bookmarks
    ) {

        public record Tag(String type, String name) {

        }
    }
}
