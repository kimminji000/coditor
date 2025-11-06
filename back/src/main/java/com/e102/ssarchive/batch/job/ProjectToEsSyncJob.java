package com.e102.ssarchive.batch.job;

import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.repository.ProjectRepository;
import com.e102.ssarchive.search.entity.ProjectDocument;
import com.e102.ssarchive.search.mapper.ProjectDocumentMapper;
import com.e102.ssarchive.search.repository.ProjectSearchRepository;
import jakarta.persistence.EntityManagerFactory;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Iterator;
import java.util.LinkedHashMap;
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
import org.springframework.batch.item.ItemReader;
import org.springframework.batch.item.ItemWriter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.PageRequest;
import org.springframework.transaction.PlatformTransactionManager;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class ProjectToEsSyncJob {

    private final ProjectRepository projectRepository;
    private final ProjectSearchRepository projectSearchRepository;
    private final JobRepository jobRepository;
    private final PlatformTransactionManager txm;
    private final EntityManagerFactory emf;

    private static final int CHUNK = 500; // 문서 평균 크기에 따라 300~1000 조정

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
            .<UUID, UUID>chunk(CHUNK, txm)
            .reader(projectUuidPagingReader())
            .writer(projectBulkWriter()) // Writer에서 배치 로딩하여 ES 저장
            .build();
    }

    @Bean
    public ItemReader<UUID> projectUuidPagingReader() {
        // 간단한 커스텀 리더: 내부적으로 페이지 인덱스를 증가시키며 UUID 목록을 순차 반환
        return new ItemReader<>() {
            int page = 0;
            Iterator<UUID> buffer = Collections.emptyIterator();

            @Override
            public UUID read() {
                if (!buffer.hasNext()) {
                    List<UUID> uuids = projectRepository.findProjectUuids(
                        PageRequest.of(page++, CHUNK));
                    if (uuids.isEmpty()) return null;
                    buffer = uuids.iterator();
                }
                return buffer.next();
            }
        };
    }

    @Bean
    public ItemWriter<UUID> projectBulkWriter() {
        return uuidsChunk -> {
            List<UUID> ids = new ArrayList<>(uuidsChunk.getItems());
            log.info("[BATCH] UUID 청크: {}", ids.size());

            // 한 번에 로딩
            List<Project> projects = projectRepository.findAllWithTagsByUuidIn(ids);
            log.info("[BATCH] IN 조회 결과: {}", projects.size());

            // 중복 제거 (페치 조인 시 동일 Project 여러 번 로드 방지)
            Map<UUID, Project> dedup = new LinkedHashMap<>();
            for (Project p : projects) {
                dedup.put(p.getUuid(), p);
            }

            // ES 문서 변환
            List<ProjectDocument> docs = dedup.values().stream()
                .map(ProjectDocumentMapper::toDocument)
                .toList();
            log.info("[BATCH] ES 문서 수: {}", docs.size());
            log.info("[BATCH] 프로젝트 로드: {} → ES 색인: {}", dedup.size(), docs.size());
            projectSearchRepository.saveAll(docs);
        };
    }

}

