package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.ProjectTag;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProjectTagRepository extends JpaRepository<ProjectTag, UUID> {

    // 특정 태그가 사용된 프로젝트 개수 조회
    Long countByTag_Uuid(UUID tagUuid);
}
