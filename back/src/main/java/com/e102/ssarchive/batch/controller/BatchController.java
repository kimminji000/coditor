package com.e102.ssarchive.batch.controller;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/batch")
@RequiredArgsConstructor
public class BatchController {

    private final JobLauncher jobLauncher;
    private final Job projectSyncJob;

    @PostMapping("/sync-projects")
    public ResponseEntity<String> syncProjects() {
        try {
            log.info("[BATCH] ES 동기화 시작");

            JobParameters jobParameters = new JobParametersBuilder()
                .addString("startTime",
                    LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME))
                .toJobParameters();

            jobLauncher.run(projectSyncJob, jobParameters);

            log.info("[BATCH] ES 동기화 성공");
            return ResponseEntity.ok("[BATCH] ES 동기화 성공");
        } catch (Exception e) {
            log.error("[BATCH] ES 동기화 중 오류 발생 :", e);
            return ResponseEntity.internalServerError()
                .body("[BATCH] ES 동기화 중 오류 발생 :" + e.getMessage());
        }
    }
}
