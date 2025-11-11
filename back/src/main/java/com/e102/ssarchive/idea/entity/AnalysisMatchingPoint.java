package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "analysis_matching_points")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalysisMatchingPoint extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "similar_projects_uuid", nullable = false)
    private IdeaSimilarProject similarProject;

    @Column(name = "point_description", length = 30, nullable = false)
    private String pointDescription;
}
