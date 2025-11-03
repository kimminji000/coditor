package com.e102.ssarchive.search.mapper;

import com.e102.ssarchive.search.entity.TagDocument;
import com.e102.ssarchive.tag.entity.Tag;

public class TagDocumentMapper {

    public static TagDocument toDocument(Tag tag, Integer projectCount) {
        TagDocument doc = new TagDocument();

        doc.setId(tag.getUuid().toString());
        doc.setName(tag.getName());
        doc.setNameSuggest(tag.getName());
        doc.setType(tag.getTagType().name());
        doc.setProjectCount(projectCount);

        return doc;
    }
}
