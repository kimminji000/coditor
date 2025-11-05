package com.e102.ssarchive.search.service;

import static co.elastic.clients.elasticsearch._types.query_dsl.Operator.And;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.bool;
import static org.springframework.util.StringUtils.hasText;

import co.elastic.clients.elasticsearch._types.query_dsl.BoolQuery;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest.TagChip;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.entity.ProjectDocument;
import com.e102.ssarchive.search.entity.TagDocument;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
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

        Sort sort = switch (request.sort()) {
            case "asc" -> Sort.by(Sort.Order.asc("ordinalNum"));
            case "desc" -> Sort.by(Sort.Order.desc("ordinalNum"));
            default -> Sort.by(Sort.Order.desc("ordinalNum"));
        };

        NativeQuery query = NativeQuery.builder()
            .withQuery(bool.build()._toQuery())
            .withPageable(pageable)
            .withSort(sort)
            .withSourceFilter(new FetchSourceFilterBuilder()
                .withIncludes("title", "summary", "track", "ordinalNum", "tags", "bookmarks")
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

    @Override
    public List<TagDocument> suggest(String prefix) {
        var query = NativeQuery.builder()
            .withQuery(q -> q
                .bool(b -> b
                    .should(s -> s
                        .prefix(p -> p
                            .field("name.keyword")
                            .value(prefix)
                            .caseInsensitive(true)
                        )
                    )
                )
            )
            .withPageable(PageRequest.of(0, 10)) // 최대 10개 결과
            .build();

        // 실행
        SearchHits<TagDocument> hits = operations.search(query, TagDocument.class);

        // 결과 반환
        return hits.getSearchHits().stream()
            .map(hit -> hit.getContent())
            .collect(Collectors.toList());
    }


    private void addTagFilters(BoolQuery.Builder bool, List<TagChip> chips) {
        if (chips == null || chips.isEmpty()) {
            return;
        }

        // 널값이나 공백 방지
        List<ProjectSearchRequest.TagChip> valid = chips.stream()
            .filter(c -> hasText(c.type()) && hasText(c.name()))
            .toList();
        if (valid.isEmpty()) {
            return;
        }

        Map<String, List<TagChip>> byType = valid.stream()
            .collect(Collectors.groupingBy(c -> norm(c.type())));

        byType.forEach((type, sameTypeChips) -> {
            if (!hasText(type) || sameTypeChips.isEmpty()) {
                return;
            }

            var names = sameTypeChips.stream()
                .map(c -> norm(c.name()))
                .filter(org.springframework.util.StringUtils::hasText)
                .distinct()
                .toList();
            if (names.isEmpty()) {
                return;
            }

            names.forEach(name -> bool.filter(q -> q.nested(n -> n
                .path("tags")
                .query(nq -> nq.bool(nb -> nb
                    .must(m -> m.term(t -> t.field("tags.type").value(type)))
                    .must(m -> m.term(t -> t.field("tags.name").value(name)))
                ))
            )));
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
            tags,
            src.getBookmarks()
        );
    }

    private String norm(String s) {
        return s == null ? null : s.trim().toLowerCase(Locale.ROOT);
    }

    private String upcase(String s) {
        return s == null ? null : s.toUpperCase(Locale.ROOT);
    }
}
