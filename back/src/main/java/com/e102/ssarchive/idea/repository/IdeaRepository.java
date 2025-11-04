package com.e102.ssarchive.idea.repository;

import com.e102.ssarchive.idea.entity.Idea;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IdeaRepository extends JpaRepository<Idea, UUID> {
}
