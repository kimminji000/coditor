package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseTimeEntity;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.*;

@Entity
@Table(name = "ideas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Idea extends BaseTimeEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_uuid", nullable = false)
    private User user;

    @Column(name = "title", length = 50)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "ai_summary", length = 500)
    private String aiSummary;

    @Builder.Default
    @OneToMany(mappedBy = "idea", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<IdeaSimilarProject> similarProjects = new ArrayList<>();

    @Builder.Default
    @OneToMany(mappedBy = "idea", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<IdeaTechDifferentiation> techDifferentiations = new ArrayList<>();

    @Builder.Default
    @OneToMany(mappedBy = "idea", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProjectRef> techReferenceProjects = new ArrayList<>();

    @Builder.Default
    @OneToMany(mappedBy = "idea", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<IdeaExpansionDirection> expansionDirections = new ArrayList<>();

    @Builder.Default
    @OneToMany(mappedBy = "idea", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<IdeaLimitation> limitations = new ArrayList<>();

    // ⭐️ 연관관계 편의 메서드 (AI 데이터 저장 시 사용)
    public void addSimilarProject(IdeaSimilarProject similarProject) {
        this.similarProjects.add(similarProject);
        similarProject.setIdea(this);
    }

    public void addTechDifferentiation(IdeaTechDifferentiation differentiation) {
        this.techDifferentiations.add(differentiation);
        differentiation.setIdea(this);
    }

    public void addTechReferenceProject(ProjectRef projectRef) {
        this.techReferenceProjects.add(projectRef);
        projectRef.setIdea(this);
    }

    public void addExpansionDirection(IdeaExpansionDirection direction) {
        this.expansionDirections.add(direction);
        direction.setIdea(this);
    }

    public void addLimitation(IdeaLimitation limitation) {
        this.limitations.add(limitation);
        limitation.setIdea(this);
    }
}
