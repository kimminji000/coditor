package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.entity.TagType;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

public interface TagSaveService {

    List<Tag> saveTagsWithTransaction(UUID projectId,
                                              List<ProjectFeatureTagsRequest> featureTags,
                                              List<Tag> existingTags,
                                              Map<String, String> newTagDescriptions,
                                              Map<String, TagType> allTagDetails,
                                              Set<String> projectTagNames);
}
