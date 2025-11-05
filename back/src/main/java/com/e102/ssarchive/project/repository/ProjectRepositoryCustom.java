package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.dto.response.ProjectDetailResponse;
import com.e102.ssarchive.project.dto.response.ProjectForTagResponse;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProjectRepositoryCustom {

    /**
     * 특정 태그가 포함된 프로젝트 목록을 스크랩 수와 함께 페이지네이션하여 조회합니다.
     *
     * @param tagUuid  조회할 태그의 UUID
     * @param pageable 페이지 정보 (정렬 포함)
     * @return 페이지네이션된 프로젝트 정보
     */
    Page<ProjectForTagResponse> findProjectsByTag(UUID tagUuid, Pageable pageable);

    Optional<ProjectDetailResponse> findProjectDetailByUuid(UUID projectUuid);
    void increaseViewCount(UUID projectUuid);
}
