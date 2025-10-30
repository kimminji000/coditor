package com.e102.ssarchive.search.service;

import static co.elastic.clients.elasticsearch._types.query_dsl.Operator.And;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.bool;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.multiMatch;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.term;

import co.elastic.clients.elasticsearch._types.query_dsl.BoolQuery;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest.TagChip;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.entity.ProjectDocument;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.elasticsearch.client.elc.NativeQuery;
import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
import org.springframework.data.elasticsearch.core.SearchHit;
import org.springframework.data.elasticsearch.core.SearchHits;
import org.springframework.data.elasticsearch.core.query.FetchSourceFilterBuilder;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class ProjectSearchServiceImpl implements ProjectSearchService {

    private final ElasticsearchOperations operations;

    @Override
    public ProjectSearchResponse search(ProjectSearchRequest request) {
        var bool = bool();

        // 키워드 검색
        if (request.keyword() != null && !request.keyword().isBlank()) {
            bool.must(multiMatch(m -> m
                .query(request.keyword())
                .fields("title^3,summary^2,detail")
                .operator(And)
            ));
        }

        // 태그 필터
        addTagFilters(bool, request.tags());

        // 페이징
        var pageable = PageRequest.of(Math.max(request.page(), 0), Math.max(request.size(), 1));

        // 쿼리 빌드
        NativeQuery query = NativeQuery.builder().withQuery(bool.build()._toQuery())
            .withPageable(pageable).withSourceFilter(
                new FetchSourceFilterBuilder().withIncludes("title", "summary", "track",
                    "ordinalNum", "tags").build()).build();

        // 실행
        SearchHits<ProjectDocument> hits = operations.search(query, ProjectDocument.class);

        // 매핑
        List<ProjectSearchResponse.Item> items = hits.getSearchHits().stream()
            .map(this::toItem)
            .toList();

        return new ProjectSearchResponse(items, hits.getTotalHits());
    }

    private void addTagFilters(BoolQuery.Builder bool, List<TagChip> chips) {
        if (chips == null || chips.isEmpty()) {
            return;
        }

        Map<String, List<TagChip>> byType = chips.stream()
            .collect(Collectors.groupingBy(c -> norm(c.type())));

        byType.forEach((type, sameTypeChips) -> {
            BoolQuery.Builder nestedBool = bool();
            nestedBool.must(term(t -> t.field("tags.type").value(type)));

            sameTypeChips.forEach(c ->
                nestedBool.must(term(t -> t.field("tags.name").value(norm(c.name())))));

            bool.filter(n -> n.nested(nn -> nn
                .path("tags")
                .query(nestedBool.build()._toQuery())
            ));
        });
    }

    private ProjectSearchResponse.Item toItem(SearchHit<ProjectDocument> hit) {
        var src = hit.getContent();
        var tags = Optional.ofNullable(src.getTags()).orElse(List.of()).stream()
            .map(t -> new ProjectSearchResponse.Item.Tag(
                upcase(t.getType()), t.getName()
            ))
            .toList();

        return new ProjectSearchResponse.Item(
            hit.getId(),
            src.getTitle(),
            src.getSummary(),
            src.getOrdinalNum(),
            src.getTrack(),
            tags
        );
    }

    private String norm(String s) {
        return s == null ? null : s.trim().toLowerCase(Locale.ROOT);
    }

    private String upcase(String s) {
        return s == null ? null : s.toUpperCase(Locale.ROOT);
    }
}
