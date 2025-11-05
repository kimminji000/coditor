package com.e102.ssarchive.idea.service;

import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.idea.dto.ai.AiIdeaRequest;
import com.e102.ssarchive.idea.dto.ai.AiIdeaResponse;
import com.e102.ssarchive.idea.dto.request.IdeaCreateRequest;
import com.e102.ssarchive.idea.dto.response.IdeaDetailResponse;
import com.e102.ssarchive.idea.entity.*; // ⭐️ 신규 엔티티 임포트
import com.e102.ssarchive.idea.repository.IdeaRepository;
// ⭐️ import com.e102.ssarchive.idea.repository.IdeaCacheRepository; // ⭐️ 삭제
import com.e102.ssarchive.project.entity.Project; // ⭐️ Project 임포트
import com.e102.ssarchive.project.repository.ProjectRepository; // ⭐️ ProjectRepository 임포트
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class IdeaServiceImpl implements IdeaService {

    private final IdeaRepository ideaRepository;
    private final UserRepository userRepository;
    private final AiServerClient aiServerClient;
    private final ProjectRepository projectRepository;

    @Override
    @Transactional
    public UUID createIdea(String userUuidStr, IdeaCreateRequest createRequest) {

        // 1. 사용자 엔티티 조회
        User user = userRepository.findById(UUID.fromString(userUuidStr))
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));

        // 2. AI 서버 요청 DTO 준비
        AiIdeaRequest aiRequest = AiIdeaRequest.builder()
            .title(createRequest.getTitle())
            .content(createRequest.getDescription())
            .build();

        // 3. AI 서버 호출
        log.info("[AI Server] 아이디어 분석 요청: title={}", createRequest.getTitle());
        AiIdeaResponse aiResponse = aiServerClient.getIdeaAnalysis(aiRequest)
            .block();

        if (aiResponse == null || aiResponse.getIdea() == null) {
            log.error("[AI Server] 응답이 비정상적이거나 null입니다.");
            throw new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR);
        }

        // 4. ⭐️ AI 응답에 포함된 모든 '참고 프로젝트 UUID'를 추출 (N+1 방지)
        Map<UUID, Project> projectMap = findAllReferencedProjects(aiResponse);

        // 5. ⭐️ 아이디어 DB 저장 (AI 분석 결과 포함)
        Idea idea = Idea.builder()
            .user(user)
            .title(aiResponse.getIdea().getTitle())
            .description(aiResponse.getIdea().getDescription())
            .aiSummary(aiResponse.getIdea().getAiSummary())
            .build();

        // 5-1. ⭐️ 유사 프로젝트 저장 (AI 응답 -> 엔티티 변환)
        saveSimilarProjects(idea, aiResponse.getSimilarProjects(), projectMap);

        // 5-2. ⭐️ AI 종합 분석 결과 저장 (AI 응답 -> 엔티티 변환)
        saveAiAnalysis(idea, aiResponse.getAiAnalysis(), projectMap);

        // 6. ⭐️ 아이디어 및 연관 엔티티 일괄 저장 (Cascade)
        Idea savedIdea = ideaRepository.save(idea);
        log.info("아이디어 DB 저장 완료: ideaUuid={}", savedIdea.getUuid());

        // 7. 생성된 아이디어의 UUID 반환
        return savedIdea.getUuid();
    }

    /**
     * AI 응답에 포함된 모든 참고 프로젝트 UUID를 추출하고,
     * DB에서 한 번에 조회하여 Map<UUID, Project>로 반환합니다. (N+1 방지용)
     */
    private Map<UUID, Project> findAllReferencedProjects(AiIdeaResponse aiResponse) {
        Set<UUID> projectUuids = new java.util.HashSet<>();

        // 1. 유사 프로젝트
        if (aiResponse.getSimilarProjects() != null) {
            aiResponse.getSimilarProjects().forEach(p -> projectUuids.add(p.getProjectUuid()));
        }

        AiIdeaResponse.AiAnalysisData analysis = aiResponse.getAiAnalysis();
        if (analysis != null) {
            // 2. 기술 차별점 참고
            if (analysis.getTechDifferentiations() != null && analysis.getTechDifferentiations().getReferenceProjects() != null) {
                analysis.getTechDifferentiations().getReferenceProjects().forEach(p -> projectUuids.add(p.getProjectUuid()));
            }
            // 3. 확장 방향 참고
            if (analysis.getExpansionDirections() != null) {
                analysis.getExpansionDirections().forEach(dir -> {
                    if (dir.getReferenceProjects() != null) {
                        dir.getReferenceProjects().forEach(p -> projectUuids.add(p.getProjectUuid()));
                    }
                });
            }
            // 4. 한계점 참고
            if (analysis.getLimitations() != null) {
                analysis.getLimitations().forEach(lim -> {
                    if (lim.getReferenceProjects() != null) {
                        lim.getReferenceProjects().forEach(p -> projectUuids.add(p.getProjectUuid()));
                    }
                });
            }
        }

        // DB 조회 (in query)
        return projectRepository.findAllById(projectUuids).stream()
            .collect(Collectors.toMap(Project::getUuid, Function.identity()));
    }

    /**
     * AI 응답의 '유사 프로젝트' 목록을 Idea 엔티티에 저장
     */
    private void saveSimilarProjects(Idea idea, List<AiIdeaResponse.SimilarProjectData> similarProjectData, Map<UUID, Project> projectMap) {
        if (similarProjectData == null) return;

        for (AiIdeaResponse.SimilarProjectData dto : similarProjectData) {
            Project project = projectMap.get(dto.getProjectUuid());
            if (project == null) {
                log.warn("유사 프로젝트 UUID를 찾을 수 없습니다 (무시): {}", dto.getProjectUuid());
                continue;
            }

            IdeaSimilarProject similarProject = IdeaSimilarProject.builder()
                .similarProject(project)
                .similarityScore(dto.getSimilarity() != null ? dto.getSimilarity().intValue() : 0)
                .build();

            // 매칭 포인트 저장
            if (dto.getMatchingPoints() != null) {
                for (AiIdeaResponse.MatchingPointData pointDto : dto.getMatchingPoints()) {
                    AnalysisMatchingPoint point = AnalysisMatchingPoint.builder()
                        .pointDescription(pointDto.getPointDescription())
                        .build();
                    similarProject.addMatchingPoint(point); // 연관관계 설정
                }
            }
            idea.addSimilarProject(similarProject); // 연관관계 설정
        }
    }

    /**
     * AI 응답의 '종합 분석' 결과를 Idea 엔티티에 저장
     */
    private void saveAiAnalysis(Idea idea, AiIdeaResponse.AiAnalysisData analysis, Map<UUID, Project> projectMap) {
        if (analysis == null) return;

        // 1. 기술 차별점
        if (analysis.getTechDifferentiations() != null) {
            AiIdeaResponse.TechDifferentiationsData techDto = analysis.getTechDifferentiations();

            // CORE
            if (techDto.getCore() != null) {
                techDto.getCore().forEach(core -> idea.addTechDifferentiation(
                    IdeaTechDifferentiation.builder()
                        .type(IdeaTechType.CORE)
                        .description(core.getDescription())
                        .build()
                ));
            }
            // AI
            if (techDto.getAi() != null) {
                techDto.getAi().forEach(ai -> idea.addTechDifferentiation(
                    IdeaTechDifferentiation.builder()
                        .type(IdeaTechType.AI)
                        .description(ai.getDescription())
                        .build()
                ));
            }
            // 참고 프로젝트
            if (techDto.getReferenceProjects() != null) {
                techDto.getReferenceProjects().forEach(refDto -> {
                    Project project = projectMap.get(refDto.getProjectUuid());
                    if (project != null) {
                        idea.addTechReferenceProject(ProjectRef.builder().project(project).build());
                    }
                });
            }
        }

        // 2. 확장 방향
        if (analysis.getExpansionDirections() != null) {
            analysis.getExpansionDirections().forEach(dirDto -> {
                IdeaExpansionDirection direction = IdeaExpansionDirection.builder()
                    .name(dirDto.getName())
                    .description(dirDto.getDescription())
                    .build();

                if (dirDto.getReferenceProjects() != null) {
                    dirDto.getReferenceProjects().forEach(refDto -> {
                        Project project = projectMap.get(refDto.getProjectUuid());
                        if (project != null) {
                            direction.addReferenceProject(IdeaExpansionReference.builder().project(project).build());
                        }
                    });
                }
                idea.addExpansionDirection(direction);
            });
        }

        // 3. 한계점
        if (analysis.getLimitations() != null) {
            analysis.getLimitations().forEach(limDto -> {
                IdeaLimitation limitation = IdeaLimitation.builder()
                    .limitation(limDto.getLimitation())
                    .description(limDto.getDescription())
                    .improvement(limDto.getImprovement())
                    .build();

                if (limDto.getReferenceProjects() != null) {
                    limDto.getReferenceProjects().forEach(refDto -> {
                        Project project = projectMap.get(refDto.getProjectUuid());
                        if (project != null) {
                            limitation.addReferenceProject(IdeaLimitationProject.builder().project(project).build());
                        }
                    });
                }
                idea.addLimitation(limitation);
            });
        }
    }


    @Override
    @Transactional
    public void deleteIdea(String userUuidStr, UUID ideaUuid) {
        // 1. 아이디어 조회
        Idea idea = ideaRepository.findById(ideaUuid)
            .orElseThrow(() -> new BusinessException(ErrorCode.IDEA_NOT_FOUND));

        // 2. 아이디어 소유권 확인
        if (!idea.getUser().getUuid().toString().equals(userUuidStr)) {
            log.warn("아이디어 삭제 권한 없음: ideaOwner={}, requestUser={}", idea.getUser().getUuid(), userUuidStr);
            throw new BusinessException(ErrorCode.FORBIDDEN);
        }

        // 3. DB에서 삭제 (Cascade 및 orphanRemoval이 연관 엔티티 모두 삭제)
        ideaRepository.delete(idea);
        log.info("아이디어 DB 삭제 완료: ideaUuid={}", ideaUuid);

    }

    /**
     * ⭐️ 아이디어 상세 조회 로직 (DB 기반)
     */
    @Override
    @Transactional(readOnly = true)
    public IdeaDetailResponse getIdeaDetail(String userUuidStr, UUID ideaUuid) {
        // 1. 아이디어 조회
        // ⭐️ N+1 문제를 피하려면 fetch join이 필요하지만,
        // ⭐️ 연관관계가 너무 많아 우선 LAZY + @Transactional 세션에 의존
        Idea idea = ideaRepository.findById(ideaUuid)
            .orElseThrow(() -> new BusinessException(ErrorCode.IDEA_NOT_FOUND));

        // 2. 아이디어 소유권 확인
        if (!idea.getUser().getUuid().toString().equals(userUuidStr)) {
            log.warn("아이디어 조회 권한 없음: ideaOwner={}, requestUser={}", idea.getUser().getUuid(), userUuidStr);
            throw new BusinessException(ErrorCode.FORBIDDEN);
        }

        // 3. ⭐️ DTO로 변환하여 반환 (Mapper DTO 내부에서 LAZY 로딩 발생)
        // ⭐️ Project 엔티티에 projectTags 매핑이 없으면 이 단계에서 500 에러 발생 가능
        try {
            return IdeaDetailResponse.fromEntity(idea);
        } catch (Exception e) {
            log.error("Idea 상세 DTO 변환 실패 (LAZY 로딩 또는 엔티티 매핑 문제 가능성): ideaUuid={}", ideaUuid, e);
            // ⭐️ 특히 Project.getProjectTags()에서 오류가 날 수 있음
            throw new BusinessException(ErrorCode.INTERNAL_SERVER_ERROR);
        }
    }
}
