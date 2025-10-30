package com.e102.ssarchive.project.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "similar_project")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SimilarProject extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_uuid", nullable = false)
    private Project baseProjectUuid;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "similar_project_uuid", nullable = false)
    private Project similarProjectUuid;
}
