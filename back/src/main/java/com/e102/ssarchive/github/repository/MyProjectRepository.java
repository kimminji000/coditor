package com.e102.ssarchive.github.repository;

import com.e102.ssarchive.github.entity.MyProject;
import java.util.Set;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MyProjectRepository extends JpaRepository<MyProject, UUID>, MyProjectRepositoryCustom {

    /**
     * 특정 유저가 DB에 저장한 모든 GitHub repo_id를 조회합니다. (중복 체크용)
     */
    @Query("SELECT m.repoId FROM MyProject m WHERE m.user.uuid = :userUuid")
    Set<Long> findRepoIdsByUserUuid(@Param("userUuid") UUID userUuid);
}
