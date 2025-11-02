package com.e102.ssarchive.search.event;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class TagEventListener {

//    private final TagRepository tagRepository;
//    private final TagSearchRepository tagSearchRepository;
//
//    @Async
//    @EventListener
//    public void handle(TagSavedEvent event) {
//        tagRepository.findById(event.tagId()).ifPresent(tag ->
//            tagSearchRepository.save(TagMapper.toDocument(tag))
//        );
//    }
//
//    @Async
//    @EventListener
//    public void handle(TagDeletedEvent event) {
//        tagSearchRepository.deleteById(event.tagId().toString());
//    }
}
