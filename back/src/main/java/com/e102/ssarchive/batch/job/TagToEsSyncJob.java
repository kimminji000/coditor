package com.e102.ssarchive.batch.job;

import com.e102.ssarchive.search.entity.TagDocument;
import com.e102.ssarchive.search.mapper.TagDocumentMapper;
import com.e102.ssarchive.search.repository.TagSearchRepository;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.repository.TagCountProjection;
import com.e102.ssarchive.tag.repository.TagRepository;
import jakarta.persistence.EntityManagerFactory;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.ExitStatus;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.StepExecution;
import org.springframework.batch.core.StepExecutionListener;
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
            .<Tag, TagDocument>chunk(500, txm)
            .reader(tagPagingReader())
            .processor(tagProcessor())
            .writer(tagWriter())
            .listener(new StepExecutionListener() {
                @Override
                public void beforeStep(StepExecution stepExecution) {
                    // 한 번에 집계
                    tagCountCache = tagRepository.findAllTagCounts()
                        .stream()
                        .collect(Collectors.toMap(
                            TagCountProjection::getUuid,
                            p -> p.getCnt().intValue()
                        ));
                    log.info("[BATCH] 태그 캐시 크기: {}개", tagCountCache.size());
                }
                @Override public ExitStatus afterStep(StepExecution stepExecution) { return ExitStatus.COMPLETED; }
            })
            .build();
    }

    @Bean
    public JpaPagingItemReader<Tag> tagPagingReader() {
        JpaPagingItemReader<Tag> reader = new JpaPagingItemReader<>();
        reader.setEntityManagerFactory(emf);
        reader.setQueryString("select t from Tag t order by t.uuid");
        reader.setPageSize(500);
        reader.setSaveState(false);
        return reader;
    }

    @Bean
    public ItemProcessor<Tag, TagDocument> tagProcessor() {
        return tag -> {
            int projectCount = tagCountCache.getOrDefault(tag.getUuid(), 0);
            log.info("[BATCH] 태그 처리: {} (cnt={})", tag.getName(), projectCount);
            return TagDocumentMapper.toDocument(tag, projectCount);
        };
    }

    @Bean
    public ItemWriter<TagDocument> tagWriter() {
        return items -> {
            log.info("[BATCH] 태그 ES 저장: {}개", items.size());
            tagSearchRepository.saveAll(items);
        };
    }
}
