<p align="center">
  <img src="./exec/images/CoLogo.png" width="400" alt="Coditor Logo"/>
</p>

<h1 align="center"><strong>Coditor (코디터)</strong></h1>
<p align="center">개발자의 하루를 자동으로 성장 기록으로 바꾸는 AI 기반 GitHub 개인 맞춤형 멘토링 플랫폼</p>

---

## 🚀 서비스 소개

<strong>Coditor(코디터)</strong>는 개발자의 GitHub 활동과 대화 맥락을 기반으로  
학습 · 프로젝트 · 디버깅 · 기록 자동화를 수행하는 <strong>개인 맞춤형 개발 성장 플랫폼</strong>입니다.

### ✨ Coditor의 핵심 가치
- Zero-Effort 기록 자동화  
- 실제 GitHub 데이터 기반 개인 맞춤형 AI 멘토링  
- 프로젝트·커밋·코드 변화 기반 RAG 검색/추천  
- 사용자 대화를 반영한 지속적 개인화  
- 개발자의 장기 성장 사이클 자동 구축  

<br/>

## ⭐ 주요 기능

### 1️⃣ GitHub 연동 기반 자동 개발 정보 수집
- OAuth 연동 후 레포·커밋·PR·코드 변화 자동 수집  
- 사용자 개입 없이 개인 개발 DB 생성  

### 2️⃣ 개발 패턴 분석 기반 개인 맞춤형 챗봇
- GitHub 활동 기반 실력·패턴 분석  
- 개인 맞춤형 응답 및 학습 가이드 제공  

### 3️⃣ 자체 구축 오픈소스 기반 검색 & 인사이트 제공
- 의미 기반 벡터 검색(Qdrant)  
- 유사 프로젝트 추천 및 개발 인사이트 제공  

### 4️⃣ TIL·TSL·Portfolio 자동 생성 & 레포 자동 Push
- 개발 활동 기록 기반 자동 문서 생성  
- 매일/매월 자동 업데이트  

### 5️⃣ 질문 유형별 맞춤 멘토링
- 학습 질문, 디버깅, 설계, 프로젝트 아이디어 등  
- 유형별 맞춤 정보 + 시각 자료 제공  

### 6️⃣ GitHub + 대화 기반 지속적 개인화
- 대화 기록 + GitHub 활동 분석  
- 사용할수록 더 정교해지는 AI 멘토  

<br/>

## 🧠 핵심 기술 및 아키텍처 특징

### 1️⃣ LangGraph 멀티 에이전트 아키텍처
- 의도 분석 → ToolCalling → GitHub 분석 → 챗봇 응답  
- 통합 워크플로우 기반 자동화된 에이전트 협업  

### 2️⃣ 의미 기반 벡터 검색(Qdrant)
- 키워드가 아닌 "Embedding 기반 의미 유사도 탐색"  
- 사용자 개발 맥락에 맞는 프로젝트 추천  

### 3️⃣ RAG 기반 개인화 챗봇
- GitHub 메타데이터 + 코드 + README + Diff 활용  
- 실제 개발 맥락을 반영한 고정밀 응답 생성  

### 4️⃣ 멀티 스택 기반 AI·백엔드 통합
- FastAPI(Python) → AI 분석 처리  
- Spring Boot3 → API/비즈니스 로직  
- RabbitMQ → 비동기 메시지 처리  

<br/>

## 🔍 기술 적용 상세

### 🔹 GitHub 프로젝트 분석
- LangGraph 기반 자동 분석 파이프라인  
- 커밋, README, PR, 이슈의 정적/동적 분석  
- RAG 챗봇이 참조할 수 있는 구조로 변환  

### 🔹 벡터 임베딩 기반 RAG
- OpenAI Embedding → Qdrant 저장  
- 프로젝트 유사도 분석 및 추천  

### 🔹 Agent 기반 Chat 시스템
- Redis 기반 유저 세션/상태 관리  
- 사용자 수준에 맞춘 대화 흐름 자동 조정  

### 🔹 자동 포트폴리오·TIL·TSL 생성
- LLM 기반 개발 기록 분석 및 자동 문서화  
- GitHub 원격 저장소로 자동 Push  

<br/>

## 🎨 기술 스택

### **Frontend**
- React 19
- TypeScript
- Tailwind CSS
- Vite
- React Router DOM
- Zustand
- React Markdown
- Mermaid
- D3 / Recharts

### **Backend**
- Spring Boot 3.5
- Spring Data JPA
- Spring Security
- Spring Batch
- Spring Data Redis
- Spring Data Elasticsearch
- Spring WebFlux
- QueryDSL
- JWT
- SpringDoc OpenAPI
- Java 17
- Gradle

### **AI / ML**
- FastAPI
- Python 3.11
- LangChain
- LangGraph
- OpenAI API
- APScheduler

### **Database / Storage**
- MySQL 8.0
- Redis 7
- Qdrant
- Amazon S3  

### **Infra / DevOps**
- Jenkins
- Docker
- Nginx
- RabbitMQ 3
- Elasticsearch 9.2
- Kibana 9.2
- n8n

<br/>

## 🧱 시스템 아키텍처  
> ※ 추가 필요 → `docs/images/architecture.png`

<br/>

## 🧩 주요 기능 이미지 & GIF  
<!-- 기능 프리뷰 갤러리 -->
<table align="center">
  <tr>
    <td align="center" width="33%">
      <img src="./exec/images/on1.png" alt="온보딩 화면" width="260"/><br/>
      <sub><b>온보딩 화면</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="./exec/images/dash1.png" alt="대시보드 화면" width="260"/><br/>
      <sub><b>대시보드</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="./exec/images/main1.png" alt="대화창 메인 화면" width="260"/><br/>
      <sub><b>대화창 메인</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="./exec/images/reply1.png" alt="응답 화면" width="260"/><br/>
      <sub><b>응답 화면</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="./exec/images/search1.png" alt="프로젝트 검색 화면" width="260"/><br/>
      <sub><b>프로젝트 검색</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="./exec/images/tag1.png" alt="태그 검색 화면" width="260"/><br/>
      <sub><b>태그 검색</b></sub>
    </td>
  </tr>
</table>



`예시 경로: docs/images/features/[feature_name].gif`

## 👥 팀원 소개

<table align="center">
  <tr>
    <td align="center">
      <img src="https://github.com/silence102.png" width="150"/><br/>
      <strong>김민석</strong><br/>
      팀장 · FE<br/>
      GitHub: <a href="https://github.com/silence102">@silence102</a><br/>
      Email: kimminseok333@gmail.com
    </td>
    <td align="center">
      <img src="https://github.com/kimminji000.png" width="150"/><br/>
      <strong>김민지</strong><br/>
      BE<br/>
      GitHub: <a href="https://github.com/kimminji000">@kimminji000</a><br/>
      Email: minji67641@gmail.com
    </td>
    <td align="center">
      <img src="https://github.com/donggyu-kim12.png" width="150"/><br/>
      <strong>김동규</strong><br/>
      FE<br/>
      GitHub: <a href="https://github.com/donggyu-kim12">@donggyu-kim12</a><br/>
      Email: rlaehdrb1993@naver.com
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/hj00b.png" width="150"/><br/>
      <strong>김혜정</strong><br/>
      Infra · AI<br/>
      GitHub: <a href="https://github.com/hj00b">@hj00b</a><br/>
      Email: hjeong91108@gmail.com
    </td>
    <td align="center">
      <img src="https://github.com/ParkShinyeong.png" width="150"/><br/>
      <strong>박신영</strong><br/>
      BE<br/>
      GitHub: <a href="https://github.com/ParkShinyeong">@ParkShinyeong</a><br/>
      Email: syngh503@gmail.com
    </td>
    <td align="center">
      <img src="https://github.com/Leehwa531.png" width="150"/><br/>
      <strong>박정훈</strong><br/>
      BE<br/>
      GitHub: <a href="https://github.com/Leehwa531">@Leehwa531</a><br/>
      Email: qwg531@naver.com
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/spotydol7.png" width="150"/><br/>
      <strong>전원균</strong><br/>
      BE<br/>
      GitHub: <a href="https://github.com/spotydol7">@spotydol7</a><br/>
      Email: spotydol7@gmail.com
    </td>
  </tr>
</table>

<br/>

## 📄 문서 자료

- 요구사항 명세서: ※ URL 필요  
- 와이어프레임: ※ URL 필요  
- ERD: ※ URL 필요  
- API 명세: ※ URL 필요  
- GitHub API Docs: ※ URL 필요  
- Jenkins / Docker / Mattermost: ※ 문서 or 다이어그램 필요  

<br/>

## 🎤 발표 자료 및 영상 포트폴리오

- 🔥 최종 발표 자료: ※ 링크 필요  
- 🧊 본선 / 중간 발표 자료: ※ 링크 필요  
- 📽 프로젝트 소개 영상: ※ 링크 필요  

<br/>

## 🛠 기여 가이드

```bash
# 1. 프로젝트 Fork
# 2. dev 브랜치에서 분기
git checkout dev
git pull origin dev
git checkout -b <branch-name>   # ex) 13th_A101_1234567

# 3. Commit 후 Push
git commit -am "fix: update feature"
git push origin <branch-name>

# 4. Merge Request 생성

📜 라이선스

본 프로젝트는 [License] 하에 배포됩니다.
라이선스 전문: ./LICENSE

✔️ README 100% 완성을 위해 필요한 자료 리스트

🔹 프로젝트 대표 이미지

🔹 기능별 GIF (선택)

🔹 시스템 아키텍처 이미지

🔹 발표 자료(PPT) 링크

🔹 영상 링크

🔹 문서 링크(요구사항, ERD, API 등)
