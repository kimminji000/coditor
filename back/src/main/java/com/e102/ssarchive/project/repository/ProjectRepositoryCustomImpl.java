package com.e102.ssarchive.project.repository;

import static com.e102.ssarchive.project.entity.QProject.project;
import static com.e102.ssarchive.project.entity.QProjectBookmark.projectBookmark;
import static com.e102.ssarchive.project.entity.QProjectCharacteristic.projectCharacteristic;
import static com.e102.ssarchive.project.entity.QProjectTag.projectTag;
import static com.e102.ssarchive.project.entity.QProjectFeature.projectFeature;
import static com.e102.ssarchive.project.entity.QProjectFeatureTags.projectFeatureTags;
import static com.e102.ssarchive.tag.entity.QTag.tag;
import static com.e102.ssarchive.project.entity.QProjectTag.projectTag;
import static com.querydsl.core.group.GroupBy.groupBy;
import static com.querydsl.core.group.GroupBy.list;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.project.dto.common.FeatureTagFlatDto;
import com.e102.ssarchive.project.dto.response.*;
import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQuery;
import com.querydsl.jpa.impl.JPAQueryFactory;

import java.util.*;
import java.util.stream.Collectors;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

@Slf4j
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

    @Override
    public Optional<ProjectDetailResponse> findProjectDetailByUuid(UUID projectUuid) {
        // Project의 기본 정보 조회
        ProjectDetailResponse responseDto = queryFactory
                .select(Projections.bean(ProjectDetailResponse.class,
                        project.uuid.as("projectUuid"),
                        project.track,
                        project.title,
                        project.ordinalNum,
                        project.description,
                        project.planningBackground,
                        project.award,
                        project.link,
                        project.presentationLink,
                        project.uccLink,
                        project.viewCount,
                        project.serviceTarget,
                        project.isSsafy
                ))
                .from(project)
                .where(project.uuid.eq(projectUuid))
                .fetchOne();

        if (responseDto == null) {
            return Optional.empty();
        }

        // 프로젝트 특징(Characteristics) 조회
        List<String> characteristics = queryFactory
                .select(projectCharacteristic.characteristic)
                .from(projectCharacteristic)
                .where(projectCharacteristic.project.uuid.eq(projectUuid))
                .fetch();
        responseDto.setProjectCharacteristics(characteristics);

        // 프로젝트 태그 조회
        responseDto.setProjectTags(fetchProjectTags(projectUuid));

        // 주요 기능(Features) 목록 조회 (태그 제외)
        // ProjectFeatureResponse DTO로 바로 받음
        List<ProjectFeatureResponse> features = queryFactory
                .select(Projections.bean(ProjectFeatureResponse.class,
                    projectFeature.uuid.as("featureId"),
                        projectFeature.name,
                        projectFeature.description,
                        projectFeature.techDescription
                ))
                .from(projectFeature)
                .where(projectFeature.project.uuid.eq(projectUuid))
                .fetch();

        //  찾은 모든 기능의 기술 태그(techTags) 일괄 조회
        if (!features.isEmpty()) {

            // 조회한 기능들의 UUID 리스트 추출
            List<UUID> featureUuids = features.stream()
                    .map(ProjectFeatureResponse::getFeatureId)
                    .collect(Collectors.toList());

            // Map<FeatureUUID, List<ProjectTagSummaryResponse>>를 생성
             List<FeatureTagFlatDto> featureTechTagFlatList = queryFactory
                     .select(Projections.constructor(FeatureTagFlatDto.class,
                         projectFeatureTags.feature.uuid, // featureId
                             tag.uuid,                // tagUuid
                             tag.name,                // tagName
                             tag.tagType.stringValue()  // tagType
                     ))
                     .from(projectFeatureTags)
                     .join(projectFeatureTags.tag, tag)
                     .where(projectFeatureTags.feature.uuid.in(featureUuids))
                     .fetch();

            Map<UUID, List<ProjectTagSummaryResponse>> featureTechTagMap = featureTechTagFlatList.stream()
                    .collect(
                            Collectors.groupingBy(
                                    FeatureTagFlatDto::featureId, // Map의 Key (featureId)
                                    Collectors.mapping( // Map의 Value (List<ProjectTagSummaryResponse>)
                                            // FeatureTagFlatDto -> ProjectTagSummaryResponse 변환
                                            flatDto -> new ProjectTagSummaryResponse(
                                                    flatDto.tagUuid(),
                                                    flatDto.tagName(),
                                                    flatDto.tagType()
                                            ),
                                            Collectors.toList() // List로 수집
                                    )
                            )
                    );
            // features 리스트를 순회하며 tagMap에서 태그를 주입
            features.forEach(f ->
                    f.setTechTags(featureTechTagMap.getOrDefault(f.getFeatureId(), Collections.emptyList()))
            );
        }
        // 조회된 기능 목록을 메인 DTO에 설정
        responseDto.setProjectFeatures(features);

        return Optional.of(responseDto);
    }

  @Override
  public void increaseViewCount(UUID projectUuid) {
    long affectedRows = queryFactory.update(project)
        .set(project.viewCount, project.viewCount.add(1))
        .where(project.uuid.eq(projectUuid))
        .execute();

    if(affectedRows == 0) {
      log.error("프로젝트 조회수 증가 안됨. 해당하는 프로젝트 없음 projectUuid: {}", projectUuid);
      throw new BusinessException(ErrorCode.NOT_FOUND_PROJECT);
    }
  }

  private List<ProjectTagSummaryResponse> fetchProjectTags(UUID projectUuid) {
        return queryFactory
                .select(Projections.constructor(ProjectTagSummaryResponse.class,
                        tag.uuid,
                        tag.name,
                        tag.tagType.stringValue()
                ))
                .from(projectTag) //  QProjectTag 사용
                .join(projectTag.tag, tag) // ProjectTag -> Tag 조인
                .where(projectTag.project.uuid.eq(projectUuid)) // projectUuid로 필터링
                .fetch();
    }
}
