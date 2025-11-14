package com.e102.ssarchive.github.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GithubRepoListResponse {

    @JsonProperty("count")
    private int count;

    @JsonProperty("repositories")
    private List<GithubRepoNameResponse> repositories;

    public static GithubRepoListResponse of(List<GithubRepoNameResponse> repositories) {
        return GithubRepoListResponse.builder()
            .count(repositories.size())
            .repositories(repositories)
            .build();
    }
}
