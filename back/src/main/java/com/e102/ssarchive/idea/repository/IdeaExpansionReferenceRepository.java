package com.e102.ssarchive.idea.repository;

import com.e102.ssarchive.idea.entity.IdeaExpansionReference;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IdeaExpansionReferenceRepository extends JpaRepository<IdeaExpansionReference, UUID> {
}
