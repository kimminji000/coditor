package com.e102.ssarchive.github.repository;

import java.util.Set;
import java.util.UUID;

public interface MyProjectRepositoryCustom {

    /**
     * (QueryDSL) 특정 유저가 DB에 저장한 모든 GitHub repo_id를 조회합니다. (중복 체크용)
     */
    Set<Long> findRepoIdsByUserUuid(UUID userUuid);
}
