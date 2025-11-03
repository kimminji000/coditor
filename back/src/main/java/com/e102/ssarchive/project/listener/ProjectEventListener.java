package com.e102.ssarchive.project.listener;

import com.e102.ssarchive.project.event.ProjectDeletedEvent;
import com.e102.ssarchive.project.event.ProjectSavedEvent;
import com.e102.ssarchive.project.event.ProjectTagEvent;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.search.entity.ProjectDocument;
import com.e102.ssarchive.search.mapper.ProjectDocumentMapper;
import com.e102.ssarchive.search.repository.ProjectSearchRepository;
import com.e102.ssarchive.tag.service.TagService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class ProjectEventListener {

    private final TagService tagService;
    private final ProjectRepository projectRepository;
    private final ProjectSearchRepository searchRepository;
    private final ApplicationEventPublisher eventPublisher;

    /**
     * 프로젝트 태그 이벤트를 비동기로 처리합니다. ProjectService에서 프로젝트 저장 후 발행한 이벤트를 수신하여 태그 처리 로직을 실행합니다.
     *
     * @param event 프로젝트 태그 이벤트 (projectId, tags 포함)
     */
    @Async
    @EventListener
    public void handleProjectTagEvent(ProjectTagEvent event) {
        log.info("[Event Listener] 프로젝트 태그 이벤트 수신: projectId={}", event.getProjectId());
        try {
            tagService.processProjectTags(event.getProjectId(), event.getTags());
            log.info("[Event Listener] 프로젝트 태그 처리 완료: projectId={}", event.getProjectId());
            eventPublisher.publishEvent(new ProjectSavedEvent(event.getProjectId()));
            log.info("[Event Listener] 프로젝트 저장 이벤트 발행: projectId={}", event.getProjectId());
        } catch (Exception e) {
            log.error("[Event Listener] 프로젝트 태그 처리 실패: projectId={}", event.getProjectId(), e);
            // 비동기 처리이므로 예외를 던지지 않고 로그만 기록
        }
    }

    /**
     * 프로젝트 ES 저장 이벤트를 비동기로 처리합니다. ProjectService에서 프로젝트 저장 후 발행한 이벤트를 수신하여 ES에 저장 로직을 실행합니다.
     *
     * @param event 프로젝트 저장 이벤트
     */
    @Async
    @EventListener
    public void handleProjectSavedEvent(ProjectSavedEvent event) {
        log.info("[Event Listener] 프로젝트 저장 이벤트 수신: projectId={}", event.projectId());
        projectRepository.findByUuidWithTags(event.projectId()).ifPresent(p -> {
            ProjectDocument doc = ProjectDocumentMapper.toDocument(p);
            searchRepository.save(doc);
            log.info("[Event Listener] 프로젝트 ES 저장 완료: projectId={}", event.projectId());
        });
    }

    /**
     * 프로젝트 ES 삭제 이벤트를 비동기로 처리합니다. ProjectService에서 프로젝트 삭제 후 발행한 이벤트를 수신하여 ES에서 삭제 로직을 실행합니다.
     *
     * @param event 프로젝트 삭제 이벤트
     */
    @Async
    @EventListener
    public void handleProjectDeletedEvent(ProjectDeletedEvent event) {
        searchRepository.deleteById(event.projectId().toString());
    }
}
