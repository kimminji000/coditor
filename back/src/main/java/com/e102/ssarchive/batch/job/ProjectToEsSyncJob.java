package com.e102.ssarchive.batch.job;

import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.search.entity.ProjectDocument;
import com.e102.ssarchive.search.mapper.ProjectDocumentMapper;
import com.e102.ssarchive.search.repository.ProjectSearchRepository;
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
public class ProjectToEsSyncJob {

    private final ProjectRepository projectRepository;
    private final ProjectSearchRepository projectSearchRepository;
    private final JobRepository jobRepository;
    private final PlatformTransactionManager transactionManager;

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
            .<Project, ProjectDocument>chunk(10, transactionManager)
            .reader(projectReader())
            .processor(projectProcessor())
            .writer(projectWriter())
            .build();
    }

    @Bean
    public ItemReader<Project> projectReader() {
        return new ListItemReader<>(projectRepository.findAllWithTags()) {
            @Override
            public Project read() {
                Project project = super.read();
                if (project != null) {
                    log.info("[BATCH] 프로젝트 읽는 중: {} (UUID: {})", project.getTitle(),
                        project.getUuid());
                }
                return project;
            }
        };
    }

    @Bean
    public ItemProcessor<Project, ProjectDocument> projectProcessor() {
        return project -> {
            log.info("[BATCH] 프로젝트 처리 중: {}, 태그 {} 개",
                project.getTitle(),
                project.getProjectTags().size());
            return ProjectDocumentMapper.toDocument(project);
        };
    }

    @Bean
    public ItemWriter<ProjectDocument> projectWriter() {
        return chunk -> {
            List<ProjectDocument> documents = (List<ProjectDocument>) chunk.getItems();
            log.info("[BATCH] 프로젝트 ES 저장 중: {} 개 프로젝트", documents.size());
            projectSearchRepository.saveAll(documents);
            log.info("[BATCH] 프로젝트 ES 저장 성공: {} 개 프로젝트", documents.size());
        };
    }
}
