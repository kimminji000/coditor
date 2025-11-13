package com.e102.ssarchive.search.mapper;

import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectTag;
import com.e102.ssarchive.search.entity.ProjectDocument;
import com.e102.ssarchive.search.entity.ProjectDocument.Tag;
import java.util.List;
import java.util.Objects;

public class ProjectDocumentMapper {

    public static ProjectDocument toDocument(Project project) {
        ProjectDocument doc = new ProjectDocument();

        doc.setId(project.getUuid().toString());

        doc.setTitle(project.getTitle());
        doc.setSummary(project.getSummary());
        doc.setDetail(project.getDescription());
        doc.setOrdinalNum(project.getOrdinalNum());

        if (project.getTrack() != null) {
            doc.setTrack(project.getTrack().name());
        }

        if (project.getLink() != null && !project.getLink().isBlank()) {
            doc.setLinks(List.of(project.getLink()));
        }

        doc.setBookmarks(0);

        if (project.getProjectTags() != null && !project.getProjectTags().isEmpty()) {
            List<Tag> tagDocs = project.getProjectTags().stream()
                .map(ProjectDocumentMapper::toTagDocument)
                .filter(Objects::nonNull)
                .toList();

            doc.setTags(tagDocs);
        }

        return doc;
    }

    private static Tag toTagDocument(ProjectTag projectTag) {
        if (projectTag.getTag() == null) {
            return null;
        }
        var t = projectTag.getTag();

        Tag tagDoc = new Tag();
        tagDoc.setType(t.getTagType().name().toLowerCase());
        tagDoc.setName(t.getName());
        return tagDoc;
    }
}

