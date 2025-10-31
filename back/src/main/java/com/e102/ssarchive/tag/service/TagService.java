// ssarchive/tag/service/TagService.java
package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.tag.dto.response.TagListApiResponse;
import com.e102.ssarchive.tag.entity.TagType;
import org.springframework.data.domain.Pageable;

public interface TagService {

    TagListApiResponse getTags(TagType tagType, Pageable pageable);
}
