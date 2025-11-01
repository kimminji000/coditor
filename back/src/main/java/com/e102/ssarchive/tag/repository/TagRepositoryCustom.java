package com.e102.ssarchive.tag.repository;

import com.e102.ssarchive.tag.dto.response.RelatedTagResponse;
import com.e102.ssarchive.tag.dto.response.UsageTrendResponse;
import java.util.List;
import java.util.UUID;

public interface TagRepositoryCustom {

    /**
     * 특정 태그의 기수별 프로젝트 사용 횟수를 조회합니다. (예: 10기 5회, 11기 8회)
     *
     * @param tagUuid 조회할 태그의 UUID
     * @return 기수별 사용 추이 리스트
     */
    List<UsageTrendResponse> findTagUsageTrend(UUID tagUuid);

    /**
     * 특정 태그와 함께 사용된 '기술(TECH)' 태그 목록을 사용 횟수 순으로 조회합니다. (Top 5)
     *
     * @param tagUuid 기준이 되는 태그의 UUID
     * @return 연관 기술 태그 리스트 (최대 5개)
     */
    List<RelatedTagResponse> findRelatedTechTags(UUID tagUuid);
}