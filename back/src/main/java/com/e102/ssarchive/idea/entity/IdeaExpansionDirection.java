package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.*;

@Entity
@Table(name = "idea_expansion_directions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IdeaExpansionDirection extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idea_uuid", nullable = false)
    private Idea idea;

    @Column(name = "name", length = 30, nullable = false)
    private String name;

    @Column(name = "description", length = 140, nullable = false)
    private String description;

    @Builder.Default
    @OneToMany(mappedBy = "direction", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<IdeaExpansionReference> referenceProjects = new ArrayList<>();
    
    public void addReferenceProject(IdeaExpansionReference reference) {
        this.referenceProjects.add(reference);
        reference.setDirection(this);
    }
}
