package com.e102.ssarchive.idea.repository;

import com.e102.ssarchive.idea.entity.IdeaTechDifferentiation;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IdeaTechDifferentiationRepository extends JpaRepository<IdeaTechDifferentiation, UUID> {
}
