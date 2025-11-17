package com.e102.ssarchive.conversation.entity;

import com.e102.ssarchive.common.entity.BaseTimeEntity;
import com.e102.ssarchive.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "conversations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Conversation extends BaseTimeEntity {

//  @ManyToOne(fetch = FetchType.LAZY)
//  @JoinColumn(name = "my_project_uuid", nullable = false)
//  private MyProject myProject;

  @Column(length = 100)
  private String title;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_uuid", nullable = false)
  private User user;

}
