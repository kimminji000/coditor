package com.e102.ssarchive.idea.entity;

import com.e102.ssarchive.common.entity.BaseTimeEntity;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.*;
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
    private User userUuid;

    @Column(name = "title", length = 50)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;
}
