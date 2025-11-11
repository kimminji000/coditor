package com.e102.ssarchive.github.repository;

import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

// ⭐️ Q-Type 클래스를 static import 합니다. (경로는 실제 생성 위치에 맞게 조정)
import static com.e102.ssarchive.github.entity.QMyProject.myProject;

@Repository
@RequiredArgsConstructor
public class MyProjectRepositoryCustomImpl implements MyProjectRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public Set<Long> findRepoIdsByUserUuid(UUID userUuid) {
        
        // JPQL: SELECT m.repoId FROM MyProject m WHERE m.user.uuid = :userUuid
        var repoIdList = queryFactory
            .select(myProject.repoId) // ⭐️ SELECT m.repoId
            .from(myProject)          // ⭐️ FROM MyProject m
            .where(myProject.user.uuid.eq(userUuid)) // ⭐️ WHERE m.user.uuid = :userUuid
            .fetch();

        // QueryDSL의 .fetch()는 List를 반환하므로, Set으로 변환하여 반환
        return new HashSet<>(repoIdList);
    }
}
