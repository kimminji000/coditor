package com.e102.ssarchive.tag.service;

import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.dto.request.ProjectTagsRequest;
import com.e102.ssarchive.tag.entity.TagType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class TagExtractor {

    /**
     * 모든 태그 이름과 타입 추출
     */
    public ExtractedTagInfo extractAllTags(ProjectTagsRequest projectTags,
                                           List<ProjectFeatureTagsRequest> featureTags) {

        // 1. 프로젝트 태그 추출
        Map<String, TagType> projectTagMap = extractProjectTagNamesWithType(projectTags);

        // 2. 피처 기술 태그 추출
        Map<String, TagType> featureTagMap = extractFeatureTagNamesWithType(featureTags);

        // 3. 전체 태그 [이름-타입] 맵 생성 (신규 태그 생성 시 사용)
        Map<String, TagType> allTagDetails = new HashMap<>(projectTagMap);
        allTagDetails.putAll(featureTagMap); // 겹치는 이름은 TECH로 덮어써도 OK

        return new ExtractedTagInfo(allTagDetails, projectTagMap.keySet());
    }

    private Map<String, TagType> extractProjectTagNamesWithType(ProjectTagsRequest tags) {
        Map<String, TagType> allTags = new HashMap<>();

        // Domain 태그
        if (tags.getDomain() != null) {
            for (String tagName : tags.getDomain()) {
                allTags.put(tagName, TagType.DOMAIN);
            }
        }

        // Feature 태그
        if (tags.getFeature() != null) {
            for (String tagName : tags.getFeature()) {
                allTags.put(tagName, TagType.FEATURE);
            }
        }

        // Tech 태그
        if (tags.getTech() != null) {
            for (List<String> techTags : tags.getTech().values()) {
                if (techTags != null) {
                    for (String tagName : techTags) {
                        allTags.put(tagName, TagType.TECH);
                    }
                }
            }
        }

        return allTags;
    }

    private Map<String, TagType> extractFeatureTagNamesWithType(
            List<ProjectFeatureTagsRequest> featureTags) {
        Map<String, TagType> extractedTags = new HashMap<>();
        if (featureTags == null) {
            return extractedTags;
        }

        featureTags.stream()
                .filter(req -> req.getTechTags() != null)
                .flatMap(req -> req.getTechTags().stream())
                .forEach(name -> extractedTags.put(name, TagType.TECH));

        return extractedTags;
    }

    @Getter
    @AllArgsConstructor
    public static class ExtractedTagInfo {
        //모든 태그의 [이름, 타입] 맵. (신규 태그 생성 시 TagType을 지정하기 위해 필요)
        private final Map<String, TagType> allTagDetails;
        //'프로젝트'에만 연결되어야 하는 태그 이름 Set. (프로젝트-태그 매핑 시 사용)
        private final java.util.Set<String> projectTagNames;
    }
}

