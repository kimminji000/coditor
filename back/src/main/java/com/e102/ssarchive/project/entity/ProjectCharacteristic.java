package com.e102.ssarchive.project.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "project_characteristics")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectCharacteristic extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_uuid", nullable = false)
    private Project projectUuid;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String characteristic;
}
