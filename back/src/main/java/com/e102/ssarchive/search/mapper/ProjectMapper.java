package com.e102.ssarchive.search.mapper;

import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.search.entity.ProjectDocument;
import java.util.List;

public class ProjectMapper {

    public static ProjectDocument toDocument(Project project) {
        ProjectDocument doc = new ProjectDocument();

        doc.setId(project.getUuid().toString());

        doc.setTitle(project.getTitle());
        doc.setSummary(project.getSummary());
        doc.setDetail(project.getDescription());
        doc.setOrdinalNum(project.getOrdinalNum());
        doc.setTrack(project.getTrack().name());

        if (project.getLink() != null && !project.getLink().isBlank()) {
            doc.setLinks(List.of(project.getLink()));
        }

        // tags는 나중에 연관관계로 가져오면 setTags() 추가
        return doc;
    }
}

