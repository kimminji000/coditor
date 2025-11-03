package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.ProjectCharacteristic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProjectCharacteristicRepository extends JpaRepository<ProjectCharacteristic, UUID> {
}
