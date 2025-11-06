package com.e102.ssarchive.tag.repository;

import com.e102.ssarchive.tag.entity.Tag;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface TagRepository extends JpaRepository<Tag, UUID>, TagRepositoryCustom {

    interface TagCountProjection {
        UUID getUuid();
        Long getCnt();
    }

    // Redis Pipeline으로 조회한 UUID 중 Cache Miss가 발생한 UUID 목록을 IN 절로 조회
    List<Tag> findByUuidIn(Collection<UUID> uuids);

    // 태그 이름으로 조회 (태그 존재 여부 확인용)
    Optional<Tag> findByName(String name);

    // 태그 이름 목록으로 일괄 조회 (배치 처리용)
    List<Tag> findByNameIn(Collection<String> names);

    // 태그 이름 목록에 없는 것만 조회 (신규 태그 확인용)
    List<Tag> findByNameNotIn(Collection<String> names);

    // TagRepository 에 추가
    @Query("""
        select t.uuid as uuid, coalesce(count(pt),0) as cnt
        from Tag t
        left join ProjectTag pt on pt.tag = t
        group by t.uuid
    """)
    List<TagCountProjection> findAllTagCounts();

    @Query("""
        select t.uuid as uuid, coalesce(count(pt),0) as cnt
        from Tag t
        left join ProjectTag pt on pt.tag = t
        where t.uuid in :tagUuids
        group by t.uuid
    """)
    List<TagCountProjection> countProjectsByTagUuids(Collection<UUID> tagUuids);
}
