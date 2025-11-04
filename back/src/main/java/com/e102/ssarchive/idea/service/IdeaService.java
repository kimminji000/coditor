package com.e102.ssarchive.idea.service;

import com.e102.ssarchive.idea.dto.request.IdeaCreateRequest;
import com.e102.ssarchive.idea.dto.response.IdeaDetailResponse;
import java.util.UUID;

public interface IdeaService {

    /**
     * 아이디어를 생성하고 AI 서버로 분석을 요청합니다.
     *
     * @param userUuid JWT 토큰에서 추출한 사용자 UUID
     * @param createRequest 아이디어 제목(선택) 및 설명(필수)
     * @return DB에 저장된 아이디어 UUID (⭐️ 반환 타입 변경)
     */
    UUID createIdea(String userUuid, IdeaCreateRequest createRequest);

    /**
     * 아이디어를 삭제합니다. (본인 확인 포함)
     *
     * @param userUuid JWT 토큰에서 추출한 사용자 UUID
     * @param ideaUuid 삭제할 아이디어 UUID
     */
    void deleteIdea(String userUuid, UUID ideaUuid);

    /**
     * ⭐️ 아이디어 상세 정보를 조회합니다. (본인 확인 포함)
     *
     * @param userUuid JWT 토큰에서 추출한 사용자 UUID
     * @param ideaUuid 조회할 아이디어 UUID
     * @return 아이디어 상세 정보 DTO
     */
    IdeaDetailResponse getIdeaDetail(String userUuid, UUID ideaUuid);
}
