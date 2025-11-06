package com.e102.ssarchive.idea.dto.response;

import com.e102.ssarchive.idea.entity.ProjectRef;
import com.e102.ssarchive.project.entity.Project;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ReferenceProjectDTO {
    private UUID projectUuid;
    private String projectTitle;

    // Overload 1 (for Tech Diff Refs)
    public static ReferenceProjectDTO fromEntity(ProjectRef ref) {
        return ReferenceProjectDTO.fromEntity(ref.getProject());
    }

    // Overload 2 (for Expansion/Limitation Refs)
    public static ReferenceProjectDTO fromEntity(Project project) {
        return ReferenceProjectDTO.builder()
            .projectUuid(project.getUuid())
            .projectTitle(project.getTitle())
            .build();
    }
}
