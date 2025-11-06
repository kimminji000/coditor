package com.e102.ssarchive.project.service;

import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.common.util.UUIDUtil;
import com.e102.ssarchive.project.dto.request.ProjectCreateRequest;
import com.e102.ssarchive.project.dto.request.ProjectFeatureTagsRequest;
import com.e102.ssarchive.project.dto.response.ProjectBookmarkResponse;
import com.e102.ssarchive.project.dto.response.ProjectCreateResponse;
import com.e102.ssarchive.project.dto.response.ProjectDetailResponse;
import com.e102.ssarchive.project.dto.response.ProjectListResponse;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectBookmark;
import com.e102.ssarchive.project.entity.ProjectCharacteristic;
import com.e102.ssarchive.project.entity.ProjectFeature;
import com.e102.ssarchive.project.event.ProjectTagEvent;
import com.e102.ssarchive.project.mapper.ProjectMapper;
import com.e102.ssarchive.project.repository.ProjectBookmarkRepository;
import com.e102.ssarchive.project.repository.ProjectCacheRepository;
import com.e102.ssarchive.project.repository.ProjectCharacteristicRepository;
import com.e102.ssarchive.project.repository.ProjectFeatureRepository;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.search.entity.ProjectDocument;
import com.e102.ssarchive.search.mapper.ProjectDocumentMapper;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.elasticsearch.client.elc.NativeQuery;
import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
import org.springframework.data.elasticsearch.core.SearchHit;
import org.springframework.data.elasticsearch.core.SearchHits;
import org.springframework.data.elasticsearch.core.document.Document;
import org.springframework.data.elasticsearch.core.mapping.IndexCoordinates;
import org.springframework.data.elasticsearch.core.query.FetchSourceFilterBuilder;
import org.springframework.data.elasticsearch.core.query.UpdateQuery;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final ProjectFeatureRepository projectFeatureRepository;
    private final ProjectCharacteristicRepository projectCharacteristicRepository;

    private final ProjectBookmarkRepository projectBookmarkRepository;
    private final UserRepository userRepository;
    private final ProjectCacheRepository projectCacheRepository;

    private final ProjectMapper projectMapper;
    private final ApplicationEventPublisher eventPublisher;

    private final ElasticsearchOperations operations;

    private static final IndexCoordinates PROJECTS_INDEX = IndexCoordinates.of("projects_v1");


    @Override
    @Transactional
    public ProjectCreateResponse insertProject(ProjectCreateRequest projectCreateRequest) {
        Project project = projectMapper.toEntity(projectCreateRequest);
        projectRepository.save(project);

        List<ProjectFeature> features = projectMapper.toFeatureEntities(
            projectCreateRequest.getProjectFeatures(), project);
        projectFeatureRepository.saveAll(features);

        List<ProjectCharacteristic> characteristics = projectMapper.toCharacteristicEntities(
            projectCreateRequest.getCharacteristics(), project);
        projectCharacteristicRepository.saveAll(characteristics);

        List<ProjectFeatureTagsRequest> featureTagList = projectMapper.toFeatureTagsDto(features,
            projectCreateRequest.getProjectFeatures());

        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                eventPublisher.publishEvent(
                    new ProjectTagEvent(project.getUuid(), projectCreateRequest.getTags(), featureTagList));
            }
        });

        return ProjectCreateResponse.fromEntity(project);
    }

    @Override
    @Transactional
    public ProjectDetailResponse findProjectById(String projectId) {
        UUID projectUuid = UUIDUtil.stringToUuid(projectId);

        projectRepository.increaseViewCount(projectUuid);
        return projectRepository.findProjectDetailByUuid(projectUuid)
                .orElseThrow(() -> {
                    return new BusinessException(ErrorCode.NOT_FOUND_PROJECT);
                });
    }

    @Transactional
    public ProjectBookmarkResponse insertProjectBookmark(String projectId, String userId) {
        UUID projectUuid = UUIDUtil.stringToUuid(projectId);
        UUID userUuid = UUID.fromString(userId);

        User user = userRepository.findById(userUuid)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));
        Project project = projectRepository.findById(projectUuid)
                        .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT));

        projectBookmarkRepository.findByUserAndProject(user, project)
                .ifPresent(bookmark -> {
                    throw new BusinessException(ErrorCode.ALREADY_EXIST_PROJECT_BOOKMARK);
                });

        ProjectBookmark newBookmark = ProjectBookmark.builder()
                .project(project)
                .user(user)
                .build();
        projectBookmarkRepository.save(newBookmark); // db 저장

        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                // DB 커밋 성공 시에만 Redis 카운트 증가
                projectCacheRepository.incrementBookCount(projectId);
                try {
                    upsertProjectToEs(projectId); // ES 반영
                } catch (Exception e) {
                    log.error("[ES] 북마크 upsert 실패 (insert): projectId={}", projectId, e);
                }
            }
        });

        return ProjectBookmarkResponse.createBookmark(projectUuid);
    }

    @Override
    @Transactional
    public ProjectBookmarkResponse deleteProjectBookmark(String projectId, String userId) {
        UUID projectUuid = UUIDUtil.stringToUuid(projectId);
        UUID userUuid = UUID.fromString(userId);

        User user = userRepository.findById(userUuid)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));
        Project project = projectRepository.findById(projectUuid)
                .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT));

        ProjectBookmark projectBookmark = projectBookmarkRepository.findByUserAndProject(user, project)
                .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT_BOOKMARK));
        projectBookmarkRepository.delete(projectBookmark);
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                // DB 커밋 성공 시에만 Redis 카운트 증가
                projectCacheRepository.decrementBookCount(projectId);
                try {
                    upsertProjectToEs(projectId); // ES 반영
                } catch (Exception e) {
                    log.error("[ES] 북마크 upsert 실패 (delete): projectId={}", projectId, e);
                }
            }
        });
        return ProjectBookmarkResponse.deleteBookmark(projectUuid);
    }

    @Override
    public ProjectListResponse getProjects(int page, int size, String sortKey) {
        var pageable = PageRequest.of(Math.max(page, 0), Math.max(size, 1));

        Sort sort = switch (sortKey) {
            case "ordinalAsc"     -> Sort.by(Sort.Order.asc("ordinalNum"));
            case "bookmarkDesc"   -> Sort.by(Sort.Order.desc("bookmarks"))
                .and(Sort.by(Sort.Order.desc("ordinalNum")));
            case "bookmarkAsc"    -> Sort.by(Sort.Order.asc("bookmarks"))
                .and(Sort.by(Sort.Order.desc("ordinalNum")));
            case "ordinalDesc" -> Sort.by(Sort.Order.desc("ordinalNum"));
            default -> Sort.by(Sort.Order.desc("ordinalNum"));
        };

        NativeQuery query = NativeQuery.builder()
            .withQuery(q -> q.matchAll(m -> m))
            .withPageable(pageable)
            .withSort(sort)
            .withTrackTotalHits(true)
            .withSourceFilter(new FetchSourceFilterBuilder()
                .withIncludes("title","summary","track","ordinalNum","tags","bookmarks")
                .build())
            .build();

        SearchHits<ProjectDocument> hits = operations.search(query, ProjectDocument.class);

        List<ProjectListResponse.Item> items = hits.getSearchHits().stream()
            .map(this::toItem)
            .toList();
        long total = hits.getTotalHits();
        boolean hasNext = ((long) (page + 1) * size) < total;

        return new ProjectListResponse(items, total, page, size, hasNext);
    }

    private ProjectListResponse.Item toItem(SearchHit<ProjectDocument> hit) {
        var src = hit.getContent();
        var tags = Optional.ofNullable(src.getTags()).orElse(List.of()).stream()
            .map(t -> new ProjectListResponse.Item.Tag(
                upcase(t.getType()), t.getName()
            ))
            .toList();

        return new ProjectListResponse.Item(
            hit.getId(),
            src.getTitle(),
            src.getSummary(),
            src.getOrdinalNum(),
            src.getTrack(),
            tags,
            src.getBookmarks()
        );
    }

    private void upsertProjectToEs(String projectId) {
        // 북마크 수 redis에서 가져오기
        Double val = projectCacheRepository.getBookCount(projectId);
        long bookmarks = (val == null) ? 0L : val.longValue();

        ProjectDocument existing = operations.get(projectId, ProjectDocument.class, PROJECTS_INDEX);

        if (existing != null) {
            // 부분 업데이트
            Document doc = Document.create();
            doc.put("bookmarks", bookmarks);

            UpdateQuery uq = UpdateQuery.builder(projectId)
                .withDocument(doc)
                .build();

            operations.update(uq, PROJECTS_INDEX);

            log.info("[ES] 북마크 업데이트 완료(upd): projectId={}, bookmarks={}", projectId, bookmarks);
            return;
        }

        // 문서가 없으면 생성
        UUID uuid = UUIDUtil.stringToUuid(projectId);
        Project project = projectRepository.findByUuidWithTags(uuid)
            .orElseGet(() -> projectRepository.findById(uuid)
                .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND_PROJECT)));

        ProjectDocument doc = ProjectDocumentMapper.toDocument(project);
        doc.setBookmarks((int) bookmarks);

        operations.save(doc, PROJECTS_INDEX);
        operations.indexOps(PROJECTS_INDEX).refresh();

        log.info("[ES] 북마크 업데이트 완료(upsert): projectId={}, bookmarks={}", projectId, bookmarks);
    }

    private String upcase(String s) {
        return s == null ? null : s.toUpperCase(Locale.ROOT);
    }
}
