package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "idea_tech_differentiations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IdeaTechDifferentiation extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idea_uuid", nullable = false)
    private Idea idea;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false)
    private IdeaTechType type;

    @Column(name = "description", length = 50, nullable = false)
    private String description;
}
