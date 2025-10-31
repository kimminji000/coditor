package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.ProjectFeature;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProjectFeatureRepository extends JpaRepository<ProjectFeature, UUID> {
}
