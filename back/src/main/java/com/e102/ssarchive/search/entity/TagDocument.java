package com.e102.ssarchive.search.entity;

import java.time.Instant;
import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.CompletionField;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;
import org.springframework.data.elasticsearch.annotations.Mapping;
import org.springframework.data.elasticsearch.annotations.Setting;

@Getter
@Setter
@Document(indexName = "tags_v1")
@Setting(settingPath = "/es/tags-settings.json")
@Mapping(mappingPath = "/es/tags-mappings.json")
public class TagDocument {

    @Id
    private String id;

    @Field(type = FieldType.Keyword)
    private String type; // tech | domain | feature

    @Field(type = FieldType.Keyword)
    private String name;

    @CompletionField(analyzer = "ko_nori", searchAnalyzer = "ko_nori")
    private String nameSuggest; // 자동완성용

    @Field(type = FieldType.Date)
    private Instant createdAt;

    @Field(type = FieldType.Date)
    private Instant updatedAt;
}
