// ssarchive/tag/dto/response/TagListApiResponse.java
package com.e102.ssarchive.tag.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class TagListResponse {

    private List<TagSummaryResponse> content;
    private boolean hasNext;
    private Long lastId;
    private TagCountStats counts;
}
