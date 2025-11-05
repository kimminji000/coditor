package com.e102.ssarchive.project.dto.response;

import com.e102.ssarchive.project.dto.common.Track;
import com.e102.ssarchive.project.entity.Project;
import com.e102.ssarchive.project.entity.ProjectCharacteristic;
import com.e102.ssarchive.project.entity.ProjectFeature;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectDetailResponse {

    private UUID projectUuid;
    private Track track;
    private String title;
    private Integer ordinalNum;
    private String description;
    private String planningBackground;
    private Boolean award;
    private String link;
    private String presentationLink;
    private String uccLink;
    private Integer viewCount;
    private String serviceTarget;
    private Boolean isSsafy;
    private List<ProjectTagSummaryResponse> projectTags;
    private List<String> projectCharacteristics;
    private List<ProjectFeatureResponse> projectFeatures;

//    public static ProjectDetailResponse fromEntity(Project project) {
//        return ProjectDetailResponse.builder()
//                .projectUuid(project.getUuid())
//                .track(project.getTrack())
//                .ordinalNum(project.getOrdinalNum())
//                .description(project.getDescription())
//                .planningBackground(project.getPlanningBackground())
//                .award(project.getAward())
//                .link(project.getLink())
//                .presentationLink(project.getPresentationLink())
//                .uccLink(project.getUccLink())
//                .viewCount(project.getViewCount())
//                .serviceTarget(project.getServiceTarget())
//                .build();
//    }

}
