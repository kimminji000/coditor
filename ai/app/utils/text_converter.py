def project_to_text(project: dict) -> str:

    # ========== 기본 필드 ==========
    track = project.get("track", "")  # 트랙
    title = project.get("title", "")  # 서비스 명
    ordinal_num = project.get("ordinal_num", "")  # 기수
    summary = project.get("summary", "")  # 한줄 소개
    description = project.get("description", "")  # 설명
    planning_background = project.get("planning_background", "")  # 기획배경
    limitation = project.get("limitation", "")  # 한계
    extensibility = project.get("extensibility", "")  # 확장 가능성
    award = project.get("award", False)  # 수상내역
    target = project.get("target", "")  # 서비스 대상

    # ========== 프로젝트 특징 ==========
    character = ", ".join(project.get("character", []))

    # ========== 기능 목록 ==========
    features = project.get("project_features", [])
    feature_texts = []
    for f in features:
        name = f.get("name", "")
        desc = f.get("description", "")
        tech = ", ".join(f.get("tech", []))
        tech_desc = f.get("tech_description", "")
        feature_texts.append(f"{name}: {desc} (사용 기술: {tech}). {tech_desc}")

    # ========== 태그 정보 ==========
    tags = project.get("tags", {})
    domain_tags = ", ".join(tags.get("domain", []))
    feature_tags = ", ".join(tags.get("feature", []))
    tech_tags = tags.get("tech", {})

    tech_summary = []
    for category, stack in tech_tags.items():
        if isinstance(stack, list) and stack:
            tech_summary.append(f"{category}: {', '.join(stack)}")

    tech_text = "; ".join(tech_summary)

    # ========== 문장 구성 ==========
    text = f"""
    '{title}' 프로젝트는 {track} 트랙의 {ordinal_num}기 자율 프로젝트입니다.
    한줄소개: {summary}
    설명: {description}

    기획 배경: {planning_background}
    주요 대상: {target}
    프로젝트의 핵심 특징은 {character} 입니다.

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

    수상 여부: {"수상한 프로젝트입니다." if award else "수상 내역은 없습니다."}
    """

    return " ".join(text.split())
