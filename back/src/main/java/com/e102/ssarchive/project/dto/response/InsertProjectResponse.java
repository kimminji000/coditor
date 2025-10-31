package com.e102.ssarchive.project.dto.response;

import com.e102.ssarchive.project.entity.Project;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class InsertProjectResponse {
    private UUID projectId;

    public static InsertProjectResponse fromEntity(Project project) {
        return new InsertProjectResponse(project.getUuid());
    }
}
