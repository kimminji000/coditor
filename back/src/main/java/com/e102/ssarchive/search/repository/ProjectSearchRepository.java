package com.e102.ssarchive.search.repository;

import com.e102.ssarchive.search.entity.ProjectDocument;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

public interface ProjectSearchRepository extends ElasticsearchRepository<ProjectDocument, String> {

}
