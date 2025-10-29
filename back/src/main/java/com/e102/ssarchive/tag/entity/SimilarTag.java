package com.e102.ssarchive.tag.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "similar_tags")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SimilarTag extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "base_tag_uuid", nullable = false)
    private Tag baseTag;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "similar_tag_uuid", nullable = false)
    private Tag similarTag;
}
