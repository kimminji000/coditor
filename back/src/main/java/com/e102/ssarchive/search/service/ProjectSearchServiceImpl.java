package com.e102.ssarchive.search.service;

import static co.elastic.clients.elasticsearch._types.query_dsl.Operator.And;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.bool;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.multiMatch;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.nested;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.term;
import static org.springframework.util.StringUtils.hasText;

import co.elastic.clients.elasticsearch._types.query_dsl.BoolQuery;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest.TagChip;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.entity.ProjectDocument;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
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
        if (hasText(request.keyword())) {
            bool.must(q -> q.multiMatch(mm -> mm
                .query(request.keyword())
                .fields("title^3", "summary^2", "detail")
                .operator(And)
            ));
        }

        // 태그 필터
        addTagFilters(bool, request.tags());

        var pageable = PageRequest.of(Math.max(request.page(), 0), Math.max(request.size(), 1));

        NativeQuery query = NativeQuery.builder()
            .withQuery(bool.build()._toQuery())
            .withPageable(pageable)
            .withSourceFilter(new FetchSourceFilterBuilder()
                    .withIncludes("title", "summary", "track", "ordinalNum", "tags")
                    .build())
            .build();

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

        // 널값이나 공백 방지
        List<ProjectSearchRequest.TagChip> valid = chips.stream()
            .filter(c -> hasText(c.type()) && hasText(c.name()))
            .toList();
        if (valid.isEmpty()) return;

        Map<String, List<TagChip>> byType = valid.stream()
            .collect(Collectors.groupingBy(c -> norm(c.type())));

        byType.forEach((type, sameTypeChips) -> {
            if (!hasText(type) || sameTypeChips.isEmpty()) return;

            var names = sameTypeChips.stream()
                .map(c -> norm(c.name()))
                .filter(org.springframework.util.StringUtils::hasText)
                .distinct()
                .toList();
            if (names.isEmpty()) return;

            bool.filter(q -> q.nested(n -> n
                .path("tags")
                .query(nq -> nq.bool(nb -> {
                    nb.must(m -> m.term(t -> t.field("tags.type").value(type)));
                    names.forEach(nm ->
                        nb.must(m -> m.term(t -> t.field("tags.name").value(nm)))
                    );
                    return nb;
                }))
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
