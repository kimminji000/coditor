package com.e102.ssarchive.tag.repository;

import java.util.UUID;

public interface TagCountProjection {
    UUID getUuid();
    Long getCnt();
}
