package com.e102.ssarchive.project.dto.response;

import com.e102.ssarchive.project.entity.Project;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class InsertProjectResponseDto {
    private UUID projectId;

    public static InsertProjectResponseDto fromEntity(Project project) {
        return new InsertProjectResponseDto(project.getUuid());
    }
}
