package com.e102.ssarchive.batch.job;

import com.e102.ssarchive.project.repository.ProjectTagRepository;
import com.e102.ssarchive.search.entity.TagDocument;
import com.e102.ssarchive.search.mapper.TagDocumentMapper;
import com.e102.ssarchive.search.repository.TagSearchRepository;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.tag.repository.TagRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.launch.support.RunIdIncrementer;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.batch.item.ItemReader;
import org.springframework.batch.item.ItemWriter;
import org.springframework.batch.item.support.ListItemReader;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.PlatformTransactionManager;

@Slf4j
@Configuration
@RequiredArgsConstructor
public class TagToEsSyncJob {

    private final TagRepository tagRepository;
    private final ProjectTagRepository projectTagRepository;
    private final TagSearchRepository tagSearchRepository;
    private final JobRepository jobRepository;
    private final PlatformTransactionManager transactionManager;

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
            .<Tag, TagDocument>chunk(10, transactionManager)
            .reader(tagReader())
            .processor(tagProcessor())
            .writer(tagWriter())
            .build();
    }

    @Bean
    public ItemReader<Tag> tagReader() {
        return new ListItemReader<>(tagRepository.findAll()) {
            @Override
            public Tag read() {
                Tag tag = super.read();
                if (tag != null) {
                    log.info("[BATCH] 태그 읽는 중: {} (UUID: {})", tag.getName(),
                        tag.getUuid());
                }
                return tag;
            }
        };
    }

    @Bean
    public ItemProcessor<Tag, TagDocument> tagProcessor() {
        return tag -> {
            Long projectCount = projectTagRepository.countByTag_Uuid(tag.getUuid());
            log.info("[BATCH] 태그 처리 중: {}, 프로젝트 {} 개",
                tag.getName(),
                projectCount);
            return TagDocumentMapper.toDocument(tag, projectCount.intValue());
        };
    }

    @Bean
    public ItemWriter<TagDocument> tagWriter() {
        return chunk -> {
            List<TagDocument> documents = (List<TagDocument>) chunk.getItems();
            log.info("[BATCH] 태그 ES 저장 중: {} 개 태그", documents.size());
            tagSearchRepository.saveAll(documents);
            log.info("[BATCH] 태그 ES 저장 성공: {} 개 태그", documents.size());
        };
    }
}
