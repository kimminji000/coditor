package com.e102.ssarchive.project.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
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
    private TrackType track;

    @Column(name = "title", length = 40, nullable = false)
    private String title;

    @Column(name = "ordinal_num", length = 20)
    private String ordinalNum;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "planning_background", columnDefinition = "TEXT")
    private String planningBackground;

    @Enumerated(EnumType.STRING)
    @Column(name = "award")
    private AwardType award;

    @Column(name = "link", length = 255)
    private String link;

    @Column(name = "view_count", nullable = false)
    private Integer viewCount = 0;

    @Column(name = "service_target", length = 15)
    private String serviceTarget;

    @Column(name = "limitations", columnDefinition = "TEXT")
    private String limitations;

    @Column(columnDefinition = "TEXT")
    private String extensibility;
}
