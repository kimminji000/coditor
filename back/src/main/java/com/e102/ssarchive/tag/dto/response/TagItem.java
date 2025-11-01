// ssarchive/tag/dto/response/TagInfo.java
package com.e102.ssarchive.tag.dto.response;

import com.e102.ssarchive.tag.entity.Tag;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class TagItem {

    private String tagUuid;
    private String tagName;
    private String tagType;
    private String description;
    private Integer projectCount;

    public static TagItem fromEntity(Tag tag, Integer projectCount) {
        return TagItem.builder()
            .tagUuid(tag.getUuid().toString())
            .tagName(tag.getName())
            .tagType(tag.getTagType().name())
            .description(tag.getDescription())
            .projectCount(projectCount)
            .build();
    }
}
