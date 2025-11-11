package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.*;

@Entity
@Table(name = "idea_limitations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IdeaLimitation extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idea_uuid", nullable = false)
    private Idea idea;

    @Column(name = "limitation", length = 30, nullable = false)
    private String limitation;

    @Column(name = "description", length = 140, nullable = false)
    private String description;

    @Column(name = "improvement", length = 140, nullable = false)
    private String improvement;

    @Builder.Default
    @OneToMany(mappedBy = "limitation", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<IdeaLimitationProject> referenceProjects = new ArrayList<>();
    
    public void addReferenceProject(IdeaLimitationProject reference) {
        this.referenceProjects.add(reference);
        reference.setLimitation(this);
    }
}
