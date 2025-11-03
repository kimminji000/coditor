package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProjectRepository extends JpaRepository<Project, UUID>, ProjectRepositoryCustom {
}
