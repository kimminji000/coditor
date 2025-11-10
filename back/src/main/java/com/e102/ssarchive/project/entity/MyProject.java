package com.e102.ssarchive.project.entity;

import com.e102.ssarchive.common.entity.BaseEntity;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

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

  @Column(name = "repo_id", columnDefinition = "BINARY(16)")
  private UUID repoId;

  @Column(length = 100, nullable = false)
  private String name;

}
