from app.schemas.project_analysis_schema import ProjectAnalysisResult


def project_to_text(project: ProjectAnalysisResult) -> str:

    # ========== 기본 필드 ==========
    title = project.title  # 서비스 명
    summary = project.summary  # 한줄 소개
    description = project.description  # 설명
    planning_background = project.planning_background  # 기획배경
    limitation = project.limitation  # 한계
    extensibility = project.extensibility  # 확장 가능성
    target = project.target  # 서비스 대상

    # ========== 프로젝트 특징 ==========
    characteristics = ", ".join(project.characteristics)

    # ========== 기능 목록 ==========
    features = project.project_features
    feature_texts = []
    for f in features:
        name = f.name
        desc = f.description
        tech_tags = ", ".join(f.tech_tags)
        tech_desc = f.tech_description
        feature_texts.append(f"{name}: {desc} (사용 기술: {tech_tags}). {tech_desc}")

    # ========== 태그 정보 ==========
    tags = project.tags
    domain_tags = ", ".join(tags.domain)
    feature_tags = ", ".join(tags.feature)
    tech_tags = tags.tech

    tech_summary = []
    for category, stack in tech_tags.model_dump().items():
        if isinstance(stack, list) and stack:
            tech_summary.append(f"{category}: {', '.join(stack)}")

    tech_text = "; ".join(tech_summary)

    # ========== 문장 구성 ==========
    text = f"""
    프로젝트명: {title}
    한줄소개: {summary}
    설명: {description}

    기획 배경: {planning_background}
    주요 대상: {target}
    프로젝트의 핵심 특징은 {characteristics} 입니다.

    주요 기능:
    {'; '.join(feature_texts)}

    한계점:
    {limitation}

    확장 가능성:
    {extensibility}

    기술 및 태그 정보:
    도메인 태그: {domain_tags}
    기능 태그: {feature_tags}
    세부 기술 스택: {tech_text}
"""

    return " ".join(text.split())
