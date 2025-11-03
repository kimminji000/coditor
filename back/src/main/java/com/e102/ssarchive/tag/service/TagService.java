package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.project.dto.request.ProjectTagsRequest;
import com.e102.ssarchive.project.dto.response.ProjectListByTagResponse;
import com.e102.ssarchive.tag.dto.response.TagDetailResponse;
import com.e102.ssarchive.tag.dto.response.TagListResponse;
import com.e102.ssarchive.tag.entity.TagType;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface TagService {

    TagListResponse getTags(TagType tagType, Pageable pageable);

    TagDetailResponse getTagDetail(UUID tagUuid);

    void processProjectTags(UUID projectId, ProjectTagsRequest tags);

    ProjectListByTagResponse getProjectsByTag(UUID tagUuid, Pageable pageable);
}
