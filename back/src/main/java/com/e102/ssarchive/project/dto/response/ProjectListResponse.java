package com.e102.ssarchive.project.dto.response;

import java.util.List;

public record ProjectListResponse(
    List<Item> items,
    long total,
    int page,
    int size,
    boolean hasNext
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
