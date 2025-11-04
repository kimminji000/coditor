package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectBookmark;
import com.e102.ssarchive.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import java.util.Optional;
import java.util.UUID;

public interface ProjectBookmarkRepository extends JpaRepository<ProjectBookmark, UUID> {
    Optional<ProjectBookmark> findByUserAndProject(User user, Project project);

    @Modifying
    int deleteByUserAndProject(User user, Project project);
}
