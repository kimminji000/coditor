package com.e102.ssarchive.project.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.*;

@Data
@NoArgsConstructor
public class ProjectFeatureRequest {
    @NotBlank(message = "기능 이름은 필수 항목입니다.")
    private String name;

    private String description;

    private String techDescription;

    private List<String> techTags;
}
