package com.e102.ssarchive.project.dto.request;

import com.e102.ssarchive.project.dto.common.Track;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.*;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class ProjectCreateRequest {

    private Track track;

    @Size(max = 100, message = "제목은 최대 100자까지 입력 가능합니다.")
    @NotBlank(message = "제목은 필수 항목입니다.")
    private String title;

    @JsonProperty("ordinal_num")
    private Integer ordinalNum;

    private String summary;

    private String description;

    @JsonProperty("planning_background")
    private String planningBackground;

    @Valid
    @JsonProperty("project_features")
    private List<ProjectFeatureRequest> projectFeatures = new ArrayList<>();;

    private List<String> characteristics;

    private Boolean award;

    @Size(max = 255, message = "외부 링크는 최대 255자까지 입력 가능합니다.")
    private String link;

    @JsonProperty("presentation_link")
    @Size(max = 255, message = "발표 링크는 최대 255자까지 입력 가능합니다.")
    private String presentationLink;

    @JsonProperty("ucc_link")
    @Size(max = 255, message = "ucc 링크는 최대 255자까지 입력 가능합니다.")
    private String uccLink;

    private String limitation;

    private String extensibility;

    @Size(max = 100 , message = "서비스 대상(target)은 최대 100자까지 입력 가능합니다.")
    private String target;

    @Valid
    private ProjectTagsRequest tags;

    @JsonProperty("is_ssafy")
    private Boolean isSsafy;

}
