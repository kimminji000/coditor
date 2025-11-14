package com.e102.ssarchive.github.dto.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class GithubRepoNameResponse {

    @JsonProperty("id")
    private Long repoId;

    @JsonProperty("name")
    private String name;

    @JsonProperty("fork")
    private boolean isFork;


}
