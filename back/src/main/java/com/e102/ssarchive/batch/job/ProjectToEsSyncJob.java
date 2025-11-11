package com.e102.ssarchive.batch.job;

import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.repository.ProjectCacheRepository;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.search.entity.ProjectDocument;
import com.e102.ssarchive.search.mapper.ProjectDocumentMapper;
import com.e102.ssarchive.search.repository.ProjectSearchRepository;
import jakarta.persistence.EntityManagerFactory;
import java.util.List;
import java.util.Map;
import java.util.UUID;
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
public class ProjectToEsSyncJob {

    private static final int CHUNK = 500; // 문서 평균 크기에 따라 300~1000 조정

    private final ProjectRepository projectRepository;
    private final ProjectCacheRepository projectCacheRepository;
    private final ProjectSearchRepository projectSearchRepository;
    private final JobRepository jobRepository;
    private final PlatformTransactionManager txm;
    private final EntityManagerFactory emf;

    @Bean
    public Job projectSyncJob() {
        return new JobBuilder("projectSyncJob", jobRepository)
            .incrementer(new RunIdIncrementer())
            .start(projectSyncStep())
            .build();
    }

    @Bean
    public Step projectSyncStep() {
        return new StepBuilder("projectSyncStep", jobRepository)
            .<Project, ProjectDocument>chunk(CHUNK, txm)
            .reader(projectPagingReader())
            .processor(projectProcessor())
            .writer(projectWriter())
            .listener(stepReadWriteLogger())
            .build();
    }

    @Bean
    public JpaPagingItemReader<Project> projectPagingReader() {
        return new JpaPagingItemReader<Project>() {
            { // init block
                setEntityManagerFactory(emf);
                setQueryString("select p from Project p order by p.uuid");
                setPageSize(CHUNK);
                setSaveState(true); // 재시작 호환
            }

            private int lastLoggedPage = -1;

            @Override
            protected void doReadPage() {
                super.doReadPage();
                // results 는 부모 클래스의 protected 필드 (Spring Batch 표준)
                if (getPage() != lastLoggedPage) {
                    int size = (this.results == null) ? 0 : this.results.size();
                    log.info("[BATCH] Project 페이지 로드: page={}, size={}", getPage(), size);
                    lastLoggedPage = getPage();
                }
            }
        };
    }

    @Bean
    public ItemProcessor<Project, ProjectDocument> projectProcessor() {
        return project -> {
            int tagCnt = (project.getProjectTags() == null) ? 0 : project.getProjectTags().size();
            log.info("[BATCH] 프로젝트 처리 중: {} (UUID: {}), 태그 {}개",
                project.getTitle(), project.getUuid(), tagCnt);

            ProjectDocument doc = ProjectDocumentMapper.toDocument(project);
            return doc;
        };
    }

    @Bean
    public ItemWriter<ProjectDocument> projectWriter() {
        return chunk -> {
            List<ProjectDocument> docs = new java.util.ArrayList<>(chunk.getItems());
            int size = docs.size();
            log.info("[BATCH] 프로젝트 ES 저장 중: {} 개 프로젝트", size);
            if (size == 0) return;

            // 이번 청크 UUID
            List<UUID> ids = docs.stream()
                .map(d -> java.util.UUID.fromString(d.getId()))
                .toList();

            // 북마크 카운트 일괄 조회
            Map<UUID, Long> counts = projectCacheRepository.getBookCountsBulk(ids);

            // ES 문서에 북마크 주입
            for (ProjectDocument d : docs) {
                UUID id = UUID.fromString(d.getId());
                Long c = counts.get(id);
                d.setBookmarks((int) (c == null ? 0L : c));
            }

            projectSearchRepository.saveAll(docs);
            log.info("[BATCH] 프로젝트 ES 저장 성공: {} 개 프로젝트", size);
        };
    }


    @Bean
    public StepExecutionListener stepReadWriteLogger() {
        return new StepExecutionListener() {
            @Override
            public void beforeStep(StepExecution stepExecution) { /* no-op */ }

            @Override
            public ExitStatus afterStep(StepExecution se) {
                log.info("[BATCH] Step 통계 - READ: {}, FILTER: {}, WRITE: {}",
                    se.getReadCount(), se.getFilterCount(), se.getWriteCount());
                return ExitStatus.COMPLETED;
            }
        };
    }
}

