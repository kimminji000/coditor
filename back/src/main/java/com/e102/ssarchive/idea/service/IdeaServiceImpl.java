package com.e102.ssarchive.idea.service;

import com.e102.ssarchive.common.client.AiServerClient;
import com.e102.ssarchive.common.exception.BusinessException;
import com.e102.ssarchive.common.exception.ErrorCode;
import com.e102.ssarchive.idea.dto.ai.AiIdeaRequest;
import com.e102.ssarchive.idea.dto.ai.AiIdeaResponse;
import com.e102.ssarchive.idea.dto.request.IdeaCreateRequest;
import com.e102.ssarchive.idea.dto.response.IdeaDetailResponse;
import com.e102.ssarchive.idea.entity.Idea;
import com.e102.ssarchive.idea.repository.IdeaCacheRepository;
import com.e102.ssarchive.idea.repository.IdeaRepository;
import com.e102.ssarchive.user.entity.User;
import com.e102.ssarchive.user.repository.UserRepository;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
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
    private final IdeaCacheRepository ideaCacheRepository;

    @Override
    @Transactional
    public UUID createIdea(String userUuidStr, IdeaCreateRequest createRequest) { // ⭐️ 반환 타입 UUID로 변경

        // 1. 사용자 엔티티 조회
        User user = userRepository.findById(UUID.fromString(userUuidStr))
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND));

        // 2. AI 서버 요청 DTO 준비
        AiIdeaRequest aiRequest = AiIdeaRequest.builder()
            .title(createRequest.getTitle())
            .description(createRequest.getDescription())
            .build();

        // 3. AI 서버 호출
        log.info("[AI Server] 아이디어 분석 요청: title={}", createRequest.getTitle());
        AiIdeaResponse aiResponse = aiServerClient.getIdeaAnalysis(aiRequest)
            .block();

        if (aiResponse == null || aiResponse.getIdea() == null) {
            log.error("[AI Server] 응답이 비정상적이거나 null입니다.");
            throw new BusinessException(ErrorCode.WEBCLIENT_SERVER_ERROR);
        }

        // 4. 아이디어 DB 저장
        Idea idea = Idea.builder()
            .user(user)
            .title(aiResponse.getIdea().getTitle())
            .description(aiResponse.getIdea().getDescription())
            .build();

        Idea savedIdea = ideaRepository.save(idea);
        log.info("아이디어 DB 저장 완료: ideaUuid={}", savedIdea.getUuid());

        // 5. 유사 프로젝트 목록 Redis에 캐시
        ideaCacheRepository.cacheSimilarProjects(savedIdea.getUuid(), aiResponse.getSimilarProjects());

        // 6. ⭐️ 생성된 아이디어의 UUID 반환 (기존 Response DTO 대신)
        return savedIdea.getUuid();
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

        // 3. DB에서 삭제
        ideaRepository.delete(idea);
        log.info("아이디어 DB 삭제 완료: ideaUuid={}", ideaUuid);

        // 4. Redis 캐시 삭제
        ideaCacheRepository.deleteSimilarProjectsCache(ideaUuid);
    }

    /**
     * ⭐️ [신규] 아이디어 상세 조회 로직
     */
    @Override
    @Transactional(readOnly = true)
    public IdeaDetailResponse getIdeaDetail(String userUuidStr, UUID ideaUuid) {
        // 1. 아이디어 조회
        Idea idea = ideaRepository.findById(ideaUuid)
            .orElseThrow(() -> new BusinessException(ErrorCode.IDEA_NOT_FOUND));

        // 2. 아이디어 소유권 확인
        if (!idea.getUser().getUuid().toString().equals(userUuidStr)) {
            log.warn("아이디어 조회 권한 없음: ideaOwner={}, requestUser={}", idea.getUser().getUuid(), userUuidStr);
            throw new BusinessException(ErrorCode.FORBIDDEN);
        }

        // 3. Redis에서 유사 프로젝트 UUID 목록 조회
        List<String> similarUuidStrings = ideaCacheRepository.getSimilarProjectUuids(ideaUuid);

        // 4. List<String> -> List<UUID> 변환
        List<UUID> similarProjectUuids = similarUuidStrings.stream()
            .map(UUID::fromString)
            .collect(Collectors.toList());

        // 5. DTO로 변환하여 반환
        return IdeaDetailResponse.of(idea, similarProjectUuids);
    }
}
