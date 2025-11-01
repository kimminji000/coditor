package com.e102.ssarchive.tag.repository;

import com.e102.ssarchive.tag.entity.Tag;
import java.util.Collection;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TagRepository extends JpaRepository<Tag, UUID>, TagRepositoryCustom {

    // Redis Pipeline으로 조회한 UUID 중 Cache Miss가 발생한 UUID 목록을 IN 절로 조회
    List<Tag> findByUuidIn(Collection<UUID> uuids);
}