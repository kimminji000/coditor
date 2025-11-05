package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.project.entity.Project;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.*;

@Entity
@Table(name = "idea_similar_projects")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IdeaSimilarProject extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idea_uuid", nullable = false)
    private Idea idea;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "similar_project_uuid", nullable = false)
    private Project similarProject;

    @Column(name = "similarity_score", nullable = false)
    private Integer similarityScore;

    @Builder.Default
    @OneToMany(mappedBy = "similarProject", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<AnalysisMatchingPoint> matchingPoints = new ArrayList<>();
    
    public void addMatchingPoint(AnalysisMatchingPoint matchingPoint) {
        this.matchingPoints.add(matchingPoint);
        matchingPoint.setSimilarProject(this);
    }
}
