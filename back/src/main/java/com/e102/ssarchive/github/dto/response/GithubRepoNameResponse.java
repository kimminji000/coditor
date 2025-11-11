package com.e102.ssarchive.github.dto.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 레포지토리 목록 조회 시 (이름만)
 */
@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class GithubRepoNameResponse {

    @JsonProperty("Id")
    private Long repoId;

    private String name; // 레포지토리 이름
}
