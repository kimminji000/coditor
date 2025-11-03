package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.ProjectTag;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProjectTagRepository extends JpaRepository<ProjectTag, UUID> {
}
