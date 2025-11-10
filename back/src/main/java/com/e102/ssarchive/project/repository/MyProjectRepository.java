package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.MyProject;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MyProjectRepository extends JpaRepository<MyProject, UUID> {

}
