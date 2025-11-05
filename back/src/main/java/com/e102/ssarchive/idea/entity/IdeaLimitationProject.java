package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.project.entity.Project;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "idea_limitation_projects")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IdeaLimitationProject extends BaseEntity {

    // DDL의 limitation__uuid를 limitation_uuid로 수정 적용
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "limitation_uuid", nullable = false) 
    private IdeaLimitation limitation;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_uuid", nullable = false)
    private Project project;
}
