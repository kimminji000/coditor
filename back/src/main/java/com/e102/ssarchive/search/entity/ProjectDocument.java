package com.e102.ssarchive.search.entity;

import java.util.List;
import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;
import org.springframework.data.elasticsearch.annotations.InnerField;
import org.springframework.data.elasticsearch.annotations.Mapping;
import org.springframework.data.elasticsearch.annotations.MultiField;
import org.springframework.data.elasticsearch.annotations.Setting;

@Getter
@Setter
@Document(indexName = "projects_v1")
@Setting(settingPath = "/es/projects-settings.json")
@Mapping(mappingPath = "/es/projects-mappings.json")
public class ProjectDocument {

    @Id
    private String id; // projectUuid

    @MultiField(
        mainField = @Field(type = FieldType.Text, analyzer = "ko_nori"),
        otherFields = {@InnerField(suffix = "keyword", type = FieldType.Keyword)}
    )
    private String title;

    @MultiField(
        mainField = @Field(type = FieldType.Text, analyzer = "ko_nori"),
        otherFields = {@InnerField(suffix = "keyword", type = FieldType.Keyword)}
    )
    private String summary;

    @Field(type = FieldType.Text, analyzer = "ko_nori")
    private String detail;

    @Field(type = FieldType.Integer)
    private Integer ordinalNum;

    @Field(type = FieldType.Keyword)
    private String track; // COMMON|SPECIAL|SELF_DIRECTED

    @Field(type = FieldType.Boolean)
    private Boolean isSsafy;

    @Field(type = FieldType.Nested)
    private List<Tag> tags;

    @Field(type = FieldType.Nested)
    private List<String> links;

    @Field(type = FieldType.Integer)
    private Integer bookmarks;

    @Getter
    @Setter
    public static class Tag {

        @Field(type = FieldType.Keyword)
        private String type; // tech|domain|feature
        @Field(type = FieldType.Keyword)
        private String name;
    }
}
