// ssarchive/tag/dto/response/TagInfo.java
package com.e102.ssarchive.tag.dto.response;

import com.e102.ssarchive.tag.entity.Tag;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class TagInfo {

    private String tagUuid;
    private String tagName;
    private String tagType;
    private String description;
    private Integer projectCount;

    public static TagInfo fromEntity(Tag tag, Integer projectCount) {
        return TagInfo.builder()
            .tagUuid(tag.getUuid().toString())
            .tagName(tag.getName())
            .tagType(tag.getTagType().name())
            .description(tag.getDescription())
            .projectCount(projectCount)
            .build();
    }
}
