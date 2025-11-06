package com.e102.ssarchive.project.repository;

import com.e102.ssarchive.project.entity.Project;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProjectRepository extends JpaRepository<Project, UUID>, ProjectRepositoryCustom {

    Optional<Project> findByUuid(UUID id);

    @Query("""
            select distinct p
            from Project p
            left join fetch p.projectTags pt
            left join fetch pt.tag t
            where p.uuid = :id
        """)
    Optional<Project> findByUuidWithTags(@Param("id") UUID id);

    @Query("""
            select distinct p
            from Project p
            left join fetch p.projectTags pt
            left join fetch pt.tag t
        """)
    List<Project> findAllWithTags();

    @Query("select p.uuid from Project p order by p.uuid")
    List<UUID> findProjectUuids(Pageable pageable);

    @Query("""
    select distinct p from Project p
    left join fetch p.projectTags pt
    left join fetch pt.tag
    where p.uuid in :uuids
""")
    List<Project> findAllWithTagsByUuidIn(@Param("uuids") Collection<UUID> uuids);
}


