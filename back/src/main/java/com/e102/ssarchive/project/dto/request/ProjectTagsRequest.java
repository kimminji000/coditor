package com.e102.ssarchive.project.dto.request;

import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.*;

@Data
@NoArgsConstructor
public class ProjectTagsRequest {
    private List<String> domain = new ArrayList<>();;

    private List<String> feature = new ArrayList<>();;

    private Map<String, List<String>> tech = new HashMap<>();;
}