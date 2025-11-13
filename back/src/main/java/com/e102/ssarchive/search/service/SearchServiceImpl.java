package com.e102.ssarchive.search.service;

import static co.elastic.clients.elasticsearch._types.query_dsl.Operator.And;
import static co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders.bool;
import static org.springframework.util.StringUtils.hasText;

import co.elastic.clients.elasticsearch._types.query_dsl.BoolQuery;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest;
import com.e102.ssarchive.search.dto.request.ProjectSearchRequest.TagChip;
import com.e102.ssarchive.search.dto.request.SearchRequest;
import com.e102.ssarchive.search.dto.response.ProjectSearchResponse;
import com.e102.ssarchive.search.dto.response.SearchResponse;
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
public class SearchServiceImpl implements SearchService {

    private final ElasticsearchOperations operations;

    @Override
    public SearchResponse search(SearchRequest request) {
        // docTypes가 비어있으면 모든 타입 검색
        List<String> docTypes = Optional.ofNullable(request.docTypes())
            .filter(list -> !list.isEmpty())
            .orElse(List.of("project", "tag"));

        int page = Math.max(request.page() != null ? request.page() : 0, 0);
        int size = Math.max(request.size() != null ? request.size() : 10, 1);

        List<SearchHit<Object>> allHits = new java.util.ArrayList<>();
        long totalHits = 0;

        boolean isPopularitySort = "popularity".equals(request.sort());

        // 프로젝트 검색
        if (docTypes.contains("project")) {
            var projectHits = searchProjects(request, page, size, isPopularitySort);
            allHits.addAll(projectHits.getSearchHits().stream()
                .map(hit -> (SearchHit<Object>) (SearchHit<?>) hit)
                .collect(Collectors.toList()));
            totalHits += projectHits.getTotalHits();
        }

        // 태그 검색
        if (docTypes.contains("tag")) {
            var tagHits = searchTags(request, page, size, isPopularitySort);
            allHits.addAll(tagHits.getSearchHits().stream()
                .map(hit -> (SearchHit<Object>) (SearchHit<?>) hit)
                .collect(Collectors.toList()));
            totalHits += tagHits.getTotalHits();
        }

        // relevance 정렬은 ES 스코어 기준, popularity는 각 인덱스에서 이미 정렬됨
        if (isPopularitySort && docTypes.size() > 1) {
            allHits.sort((a, b) -> {
                double popA = getPopularity(a);
                double popB = getPopularity(b);
                return Double.compare(popB, popA);
            });

            // 페이지네이션 적용
            int start = page * size;
            int end = Math.min(start + size, allHits.size());
            allHits = allHits.subList(Math.min(start, allHits.size()), end);
        }

        List<com.e102.ssarchive.search.dto.response.SearchHit> items = allHits.stream()
            .map(this::toSearchHit)
            .collect(Collectors.toList());

        return new SearchResponse(
            request.query(),
            List.of(), // suggestions - 나중에 구현 가능
            List.of(), // relatedTags - 나중에 구현 가능
            items,
            totalHits
        );
    }

    @Override
    public ProjectSearchResponse searchProject(ProjectSearchRequest request) {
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

    private SearchHits<ProjectDocument> searchProjects(SearchRequest request, int page, int size, boolean isPopularitySort) {
        var bool = bool();

        // 키워드 검색
        if (hasText(request.query())) {
            var innerBool = bool();

            // 제목, 요약, 상세 검색
            innerBool.should(q -> q.multiMatch(mm -> mm
                .query(request.query())
                .fields("title^3", "summary^2", "detail")
                .operator(And)
                .fuzziness("AUTO") // 오타 허용
                .prefixLength(1)   // 처음 1글자는 정확히 일치해야 함
                .maxExpansions(50) // 최대 확장 수
            ));

            // 태그 검색 (nested)
            innerBool.should(q -> q.nested(n -> n
                .path("tags")
                .query(nq -> nq.match(m -> m
                    .field("tags.name")
                    .query(request.query())
                    .fuzziness("AUTO")
                    .prefixLength(1)  // 태그는 1글자부터 허용
                ))
            ));

            bool.must(innerBool.build()._toQuery());
        }

        var pageable = PageRequest.of(page, size);

        var queryBuilder = NativeQuery.builder()
            .withQuery(bool.build()._toQuery())
            .withPageable(pageable);

        // popularity 정렬은 ES에서 직접 처리
        if (isPopularitySort) {
            queryBuilder.withSort(Sort.by(Sort.Order.desc("bookmarks")));
        }

        return operations.search(queryBuilder.build(), ProjectDocument.class);
    }

    private SearchHits<TagDocument> searchTags(SearchRequest request, int page, int size, boolean isPopularitySort) {
        var bool = bool();

        // 키워드 검색
        if (hasText(request.query())) {
            bool.should(q -> q.match(m -> m
                .field("name")
                .query(request.query())
                .fuzziness("AUTO") // 오타 허용
                .prefixLength(1)   // 처음 2글자는 정확히 일치해야 함
            ));
            bool.should(q -> q.fuzzy(f -> f
                .field("type")
                .value(request.query())
                .fuzziness("AUTO")
                .prefixLength(1)
            ));
        }

        var pageable = PageRequest.of(page, size);

        var queryBuilder = NativeQuery.builder()
            .withQuery(bool.build()._toQuery())
            .withPageable(pageable);

        // popularity 정렬은 ES에서 직접 처리
        if (isPopularitySort) {
            queryBuilder.withSort(Sort.by(Sort.Order.desc("projectCount")));
        }

        return operations.search(queryBuilder.build(), TagDocument.class);
    }

    private double getPopularity(SearchHit<Object> hit) {
        var content = hit.getContent();
        if (content instanceof ProjectDocument project) {
            return Optional.ofNullable(project.getBookmarks()).orElse(0);
        } else if (content instanceof TagDocument tag) {
            return Optional.ofNullable(tag.getProjectCount()).orElse(0);
        }
        return 0;
    }

    private com.e102.ssarchive.search.dto.response.SearchHit toSearchHit(SearchHit<Object> hit) {
        var content = hit.getContent();

        if (content instanceof ProjectDocument project) {
            List<String> tagsFlat = Optional.ofNullable(project.getTags())
                .orElse(List.of())
                .stream()
                .map(t -> t.getType() + ":" + t.getName())
                .collect(Collectors.toList());

            return new com.e102.ssarchive.search.dto.response.SearchHit(
                hit.getId(),
                "project",
                project.getTitle(),
                project.getSummary(),
                null,
                tagsFlat,
                Optional.ofNullable(project.getBookmarks()).orElse(0).doubleValue(),
                Map.of()
            );
        } else if (content instanceof TagDocument tag) {
            return new com.e102.ssarchive.search.dto.response.SearchHit(
                hit.getId(),
                "tag",
                tag.getName(),
                null,
                tag.getType(),
                null,
                Optional.ofNullable(tag.getProjectCount()).orElse(0).doubleValue(),
                Map.of()
            );
        }

        return null;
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
