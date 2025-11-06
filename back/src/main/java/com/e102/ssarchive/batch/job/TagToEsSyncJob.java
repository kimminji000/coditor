package com.e102.ssarchive.batch.job;

import com.e102.ssarchive.search.entity.TagDocument;
import com.e102.ssarchive.search.mapper.TagDocumentMapper;
import com.e102.ssarchive.search.repository.TagSearchRepository;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.repository.TagRepository;
import jakarta.persistence.EntityManagerFactory;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.launch.support.RunIdIncrementer;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.batch.item.ItemWriter;
import org.springframework.batch.item.database.JpaPagingItemReader;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.PlatformTransactionManager;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class TagToEsSyncJob {

    private static final int CHUNK = 1000;

    private final TagRepository tagRepository;
    private final TagSearchRepository tagSearchRepository;
    private final JobRepository jobRepository;
    private final PlatformTransactionManager txm;
    private final EntityManagerFactory emf;

    // step 시작 시 한 번만 전체 count를 조회해서 메모리에 보관
    private Map<UUID, Integer> tagCountCache;

    @Bean
    public Job tagSyncJob() {
        return new JobBuilder("tagSyncJob", jobRepository)
            .incrementer(new RunIdIncrementer())
            .start(tagSyncStep())
            .build();
    }

    @Bean
    public Step tagSyncStep() {
        return new StepBuilder("tagSyncStep", jobRepository)
            .<Tag, Tag>chunk(CHUNK, txm)
            .reader(tagPagingReader())
            .processor(passThrough()) // 카운트는 Writer에서 청크 단위로 처리
            .writer(tagChunkAggregatingWriter())
            .build();
    }

    @Bean
    public JpaPagingItemReader<Tag> tagPagingReader() {
        JpaPagingItemReader<Tag> reader = new JpaPagingItemReader<>();
        reader.setEntityManagerFactory(emf);
        reader.setQueryString("select t from Tag t order by t.uuid");
        reader.setPageSize(CHUNK);
        reader.setSaveState(false);
        return reader;
    }

    @Bean
    public ItemProcessor<Tag, Tag> passThrough() {
        return t -> t; // 그대로 전달
    }

    @Bean
    public ItemWriter<Tag> tagChunkAggregatingWriter() {
        return tagsChunk -> {
            List<Tag> tags = new java.util.ArrayList<>(tagsChunk.getItems());
            if (tags.isEmpty()) return;

            List<UUID> uuids = tags.stream()
                .map(Tag::getUuid)   // ← getId() 이면 .map(Tag::getId) 로 변경
                .toList();

            Map<UUID, Integer> countMap = tagRepository.countProjectsByTagUuids(uuids).stream()
                .collect(java.util.stream.Collectors.toMap(
                    TagRepository.TagCountProjection::getUuid,
                    p -> p.getCnt().intValue()
                ));

            List<TagDocument> docs = tags.stream()
                .map(t -> TagDocumentMapper.toDocument(
                    t,
                    countMap.getOrDefault(
                        t.getUuid(),
                        0
                    )
                ))
                .toList();

            log.info("[BATCH] 태그 ES 색인: {}건 (이번 청크)", docs.size());
            tagSearchRepository.saveAll(docs);
        };
    }

}
