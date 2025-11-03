package com.e102.ssarchive.search.listener;

import com.e102.ssarchive.search.event.TagDeletedEvent;
import com.e102.ssarchive.search.event.TagSavedEvent;
import com.e102.ssarchive.search.mapper.TagDocumentMapper;
import com.e102.ssarchive.search.repository.TagSearchRepository;
import com.e102.ssarchive.tag.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class TagEventListener {

    private final TagRepository tagRepository;
    private final TagSearchRepository tagSearchRepository;

    @Async
    @EventListener
    public void handleTagSavedEvent(TagSavedEvent event) {
        tagRepository.findById(event.tagId()).ifPresent(tag ->
            tagSearchRepository.save(TagDocumentMapper.toDocument(tag, 0))
        );
    }

    @Async
    @EventListener
    public void handleTagDeletedEvent(TagDeletedEvent event) {
        tagSearchRepository.deleteById(event.tagId().toString());
    }
}
