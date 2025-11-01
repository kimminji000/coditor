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
    @NotNull
    private TrackType track;

    @Size(max = 40, message = "제목은 최대 40자까지 입력 가능합니다.")
    @NotBlank(message = "제목은 필수 항목입니다.")
    private String title;

    private Integer ordinalNum;

    private String summary;

    private String description;

    private String planningBackground;

    @Valid
    @JsonProperty("project_features")
    private List<ProjectFeatureDto> projectFeatures = new ArrayList<>();;

    private List<String> characteristics;

    private AwardType award;

    @Size(max = 255, message = "외부 링크는 최대 255자까지 입력 가능합니다.")
    private String link;

    private String limitation;

    private String extensibility;

    @Size(max = 15, message = "서비스 대상(target)은 최대 15자까지 입력 가능합니다.")
    private String target;

    @Valid
    private TagsDto tags;



}
