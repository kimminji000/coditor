// ssarchive/tag/service/TagService.java
package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.project.dto.request.ProjectTagsRequest;
import com.e102.ssarchive.tag.dto.response.TagListApiResponse;
import com.e102.ssarchive.tag.entity.TagType;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface TagService {

    TagListApiResponse getTags(TagType tagType, Pageable pageable);
    void processProjectTags(UUID projectId, ProjectTagsRequest tags);
}
