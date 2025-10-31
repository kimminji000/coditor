package com.e102.ssarchive.project.dto.request;

import com.e102.ssarchive.project.entity.AwardType;
import com.e102.ssarchive.project.entity.TrackType;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.*;

@Data
@NoArgsConstructor
public class ProjectInfoDto {

    @NotBlank(message = "트랙은 필수 항목입니다.")
    private TrackType track;

    @NotBlank(message = "제목은 필수 항목입니다.")
    private String title;

    private Integer ordinalNum;

    private String summary;

    private String description;

    private String planningBackground;

    @Valid
    @JsonProperty("project_features")
    private List<ProjectFeatureDto> projectFeatures = new ArrayList<>();;

    private List<String> character;

    private AwardType award;

    private String link;

    private String limitation;

    private String extensibility;

    private String target;

    @Valid
    private TagsDto tags;



}
