package com.e102.ssarchive.project.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.project.dto.common.Track;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.*;

@Entity
@Table(name = "projects")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Project extends BaseEntity {

    @Enumerated(EnumType.STRING)
    @Column(name = "track", nullable = false)
    private Track track;

    @Column(name = "title", length = 100, nullable = false)
    private String title;

    @Column(name = "ordinal_num")
    private Integer ordinalNum;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "planning_background", columnDefinition = "TEXT")
    private String planningBackground;

    @Column(name = "award")
    private Boolean award;

    @Column(name = "link", length = 255)
    private String link;

    @Column(name = "presentation_link", length = 255)
    private String presentationLink;

    @Column(name = "ucc_link", length = 255)
    private String uccLink;

    @Builder.Default
    @Column(name = "view_count", nullable = false)
    private Integer viewCount = 0;

    @Column(name = "service_target", length = 100)
    private String serviceTarget;

    @Column(name = "limitation", columnDefinition = "TEXT")
    private String limitation;

    @Column(columnDefinition = "TEXT")
    private String extensibility;

    @Builder.Default
    @Column(name = "is_ssafy")
    private Boolean isSsafy = false;

    @Builder.Default
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProjectTag> projectTags = new ArrayList<>();
}
