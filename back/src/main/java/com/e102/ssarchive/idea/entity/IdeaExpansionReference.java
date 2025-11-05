package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.project.entity.Project;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "idea_expansion_references")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IdeaExpansionReference extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "direction_uuid", nullable = false)
    private IdeaExpansionDirection direction;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_uuid", nullable = false)
    private Project project;
}
