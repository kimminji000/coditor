package com.e102.ssarchive.project.repository;

import static com.e102.ssarchive.project.entity.QProject.project;
import static com.e102.ssarchive.project.entity.QProjectBookmark.projectBookmark;
import static com.e102.ssarchive.project.entity.QProjectTag.projectTag;
import com.e102.ssarchive.project.dto.response.ProjectForTagResponse;
import com.e102.ssarchive.project.dto.response.QProjectForTagResponse;
import com.querydsl.jpa.impl.JPAQuery;
import com.querydsl.jpa.impl.JPAQueryFactory;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

@Repository
@RequiredArgsConstructor
public class ProjectRepositoryCustomImpl implements ProjectRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public Page<ProjectForTagResponse> findProjectsByTag(UUID tagUuid, Pageable pageable) {

        JPAQuery<ProjectForTagResponse> query = queryFactory
            .select(new QProjectForTagResponse(
                project.uuid,
                project.title,
                project.summary,
                projectBookmark.count()
            ))
            .from(projectTag)
            .join(projectTag.project, project)
            .leftJoin(projectBookmark)
            .on(projectBookmark.project.uuid.eq(project.uuid))
            .where(projectTag.tag.uuid.eq(tagUuid))
            .groupBy(project.uuid, project.title, project.summary)
            .offset(pageable.getOffset())
            .limit(pageable.getPageSize());

        query.orderBy(projectBookmark.count().desc());

        List<ProjectForTagResponse> content = query.fetch();

        JPAQuery<Long> countQuery = queryFactory
            .select(projectTag.project.uuid.countDistinct())
            .from(projectTag)
            .where(projectTag.tag.uuid.eq(tagUuid));

        Long total = countQuery.fetchOne();

        return new PageImpl<>(content, pageable, total != null ? total : 0);
    }
}
