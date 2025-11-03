package com.e102.ssarchive.tag.repository;

import com.e102.ssarchive.project.entity.QProject;
import com.e102.ssarchive.project.entity.QProjectTag;
import com.e102.ssarchive.tag.dto.response.RelatedTagResponse;
import com.e102.ssarchive.tag.dto.response.UsageTrendResponse;
import com.e102.ssarchive.tag.entity.QTag;
import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

@Repository
@RequiredArgsConstructor
public class TagRepositoryCustomImpl implements TagRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    /**
     * 특정 태그의 기수별 프로젝트 사용 횟수를 조회합니다.
     */
    @Override
    public List<UsageTrendResponse> findTagUsageTrend(UUID tagUuid) {
        QProjectTag projectTag = QProjectTag.projectTag;
        QProject project = QProject.project;

        return queryFactory
            .select(Projections.constructor(UsageTrendResponse.class,
                project.ordinalNum,
                projectTag.count()
            ))
            .from(projectTag)
            .join(projectTag.project, project)
            .where(projectTag.tag.uuid.eq(tagUuid)
                .and(project.ordinalNum.isNotNull()))
            .groupBy(project.ordinalNum)
            .orderBy(project.ordinalNum.asc())
            .fetch();
    }

    /**
     * 특정 태그와 함께 사용된 태그 목록을 사용 횟수 순으로 조회합니다. (Top 5)
     */
    @Override
    public List<RelatedTagResponse> findRelatedTags(UUID tagUuid) { // ⭐️ 메서드 이름 수정
        QProjectTag pt1 = new QProjectTag("pt1");
        QProjectTag pt2 = new QProjectTag("pt2");
        QTag t2 = new QTag("t2");

        return queryFactory
            .select(Projections.constructor(RelatedTagResponse.class,
                t2.uuid,
                t2.name,
                t2.count()
            ))
            .from(pt1)
            .join(pt2)
            .on(pt1.project.uuid.eq(pt2.project.uuid))
            .join(pt2.tag, t2)
            .where(
                pt1.tag.uuid.eq(tagUuid),
                pt2.tag.uuid.ne(tagUuid)
            )
            .groupBy(t2.uuid, t2.name)
            .orderBy(t2.count().desc())
            .limit(5)
            .fetch();
    }
}