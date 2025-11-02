package com.e102.ssarchive.search.event;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ProjectEventListener {

//    private final ProjectRepository projectRepository;
//    private final ProjectSearchRepository searchRepository;
//
//    @Async
//    @EventListener
//    public void handle(ProjectSavedEvent event) {
//        projectRepository.findById(event.projectId()).ifPresent(p -> {
//            ProjectDocument doc = ProjectMapper.toDocument(p);
//            searchRepository.save(doc);
//        });
//    }
//
//    @Async
//    @EventListener
//    public void handle(ProjectDeletedEvent event) {
//        searchRepository.deleteById(event.projectId().toString());
//    }
}
