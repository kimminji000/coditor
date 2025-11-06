package com.e102.ssarchive.idea.repository;

import com.e102.ssarchive.idea.entity.IdeaExpansionDirection;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IdeaExpansionDirectionRepository extends JpaRepository<IdeaExpansionDirection, UUID> {
}
