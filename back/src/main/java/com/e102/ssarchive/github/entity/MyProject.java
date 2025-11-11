package com.e102.ssarchive.github.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "my_projects")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MyProject extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_uuid", nullable = false)
    private User user;

    @Column(name = "repo_id", nullable = false)
    private Long repoId; // GitHub의 고유 ID

    @Column(name = "name", length = 100, nullable = false)
    private String name;
}
