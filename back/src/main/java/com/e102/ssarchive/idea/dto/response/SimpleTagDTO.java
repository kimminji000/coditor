package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.tag.entity.Tag;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class SimpleTagDTO {
    private UUID uuid;
    private String name;
    private String type;

    public static SimpleTagDTO fromEntity(Tag tag) {
        return SimpleTagDTO.builder()
            .uuid(tag.getUuid())
            .name(tag.getName())
            .type(tag.getTagType().name())
            .build();
    }
}
