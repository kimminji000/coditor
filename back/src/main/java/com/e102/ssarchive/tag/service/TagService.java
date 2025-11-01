// ssarchive/tag/service/TagService.java
package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.tag.dto.response.TagDetailResponse;
import com.e102.ssarchive.tag.dto.response.TagListResponse;
import com.e102.ssarchive.tag.entity.TagType;
import java.util.UUID;
import org.springframework.data.domain.Pageable;

public interface TagService {

    TagListResponse getTags(TagType tagType, Pageable pageable);

    TagDetailResponse getTagDetail(UUID tagUuid);
}