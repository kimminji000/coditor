package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.ProjectFeatureTags;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProjectFeatureTagsRepository extends JpaRepository<ProjectFeatureTags, UUID> {
}
