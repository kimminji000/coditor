package com.e102.ssarchive.search.repository;

import com.e102.ssarchive.search.entity.TagDocument;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

public interface TagSearchRepository extends ElasticsearchRepository<TagDocument, String> {

}
