import json
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from app.config.settings import GPT_URL, GMS_API_KEY, PROJECT_ANALYSIS_MODEL
from app.services.github_auth_service import get_decrypted_github_token
from app.services.github_service import get_file_content
from app.schemas.architecture_schema import ArchitectureResponse

# 아키텍처 생성 전용 LLM 설정
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=PROJECT_ANALYSIS_MODEL,
    temperature=0.2  # 코드를 짜야 하므로 창의성보다는 정확성 중요
).with_structured_output(ArchitectureResponse)

def generate_architecture(user_uuid: str, owner: str, repo: str) -> ArchitectureResponse:
    """
    GitHub 프로젝트의 인프라 파일을 분석하여 Mermaid 아키텍처 생성
    """
    # 1. 사용자 토큰 복호화
    token = get_decrypted_github_token(user_uuid)

    # 2. 분석할 주요 인프라/설정 파일 목록
    target_files = [
        "docker-compose.yml",
        "docker-compose.yaml",
        "Dockerfile",
        "nginx.conf",
        "server.conf",
        "k8s/deployment.yaml",
        "k8s/service.yaml",
        "Kubernetes/deployment.yaml",
        "build.gradle",      # Spring/Java 의존성 확인
        "pom.xml",           # Maven 의존성 확인
        "package.json",      # Node/React 의존성 확인
        "requirements.txt",  # Python 의존성 확인
        "README.md"          # 전체 구조 파악용
    ]

    # 3. 파일 내용 수집
    collected_files = {}
    for path in target_files:
        content = get_file_content(owner, repo, path, token)
        if content:
            # 내용이 너무 길면 앞부분만 잘라서 토큰 절약 (설정 파일은 앞부분에 중요 정보가 많음)
            collected_files[path] = content[:3000]

    if not collected_files:
        return ArchitectureResponse(
            mermaid_code="",
            description="인프라 관련 설정 파일(Docker, K8s 등)을 찾지 못해 아키텍처를 그릴 수 없습니다."
        )

    # 4. 프롬프트 작성 (사용자가 준 양식 적용)
    prompt_template = """
    당신은 시스템 아키텍처 전문가입니다.
    제공된 파일 내용을 바탕으로 프로젝트의 시스템 아키텍처를 파악하고,
    MermaidJS의 'architecture-beta' 문법을 사용하여 다이어그램 코드를 작성해주세요.

    [분석할 파일 내용]
    {file_contents}

    [필수 요구사항]
    1. 반드시 Mermaid 'architecture-beta' 문법을 사용할 것.
    2. 아이콘은 'logos' 팩을 적극 활용할 것 (예: logos:spring, logos:docker, logos:redis, logos:mysql 등).
    3. 그룹(Cloud, Storage 등)을 사용하여 구조적으로 표현할 것.
    4. 서비스 간의 연결(Edge)을 명확히 할 것.

    [Mermaid 코드 예시]
    architecture-beta
        group api(cloud)[API Server]
        service db(logos:mysql)[Database] in api
        service server(logos:spring)[Backend] in api

        service front(logos:react)[Frontend]

        front:R -- L:server
        server:B -- T:db

    위 예시 형식을 준수하여 실제 프로젝트 구조에 맞는 코드를 생성하세요.
    """

    prompt = PromptTemplate.from_template(prompt_template)
    chain = prompt | llm

    # 5. LLM 실행 및 결과 반환
    try:
        response = chain.invoke({
            "file_contents": json.dumps(collected_files, ensure_ascii=False)
        })
        return response
    except Exception as e:
        print(f"아키텍처 생성 실패: {e}")
        return ArchitectureResponse(mermaid_code="", description="분석 중 오류가 발생했습니다.")
