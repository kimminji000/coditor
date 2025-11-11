package com.e102.ssarchive.idea.repository;

import com.e102.ssarchive.idea.entity.IdeaLimitation;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IdeaLimitationRepository extends JpaRepository<IdeaLimitation, UUID> {
}
