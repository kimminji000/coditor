package com.e102.ssarchive.bookmark.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "project_bookmarks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectBookmark extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_uuid", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_uuid", nullable = false)
    private Project project;
}
