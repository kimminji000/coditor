package com.e102.ssarchive.tag.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tag_interests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TagInterest extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_uuid", nullable = false)
    private User userUuid;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tag_uuid", nullable = false)
    private Tag tagUuid;
}
