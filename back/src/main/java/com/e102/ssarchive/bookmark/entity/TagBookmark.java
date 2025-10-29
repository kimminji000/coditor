package com.e102.ssarchive.bookmark.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.tag.entity.Tag;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tag_bookmarks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TagBookmark extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_uuid", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tag_uuid", nullable = false)
    private Tag tag;
}
