# GitLab CI/CD 설정 가이드

## 📋 개요

이 프로젝트는 **GitLab CI/CD**를 통해 변경된 디렉토리(front/back/ai)만 선택적으로 빌드하도록 구성되어 있습니다.

### 핵심 특징
- ✅ **선택적 빌드**: 변경된 디렉토리만 빌드 (불필요한 빌드 방지)
- ✅ **중복 실행 방지**: front/back을 분리하여 독립적으로 실행
- ✅ **Jenkins 연동**: GitLab CI가 Jenkins webhook을 트리거
- ✅ **환경별 분리**: dev/prod 환경별 독립 파이프라인

---

## 🏗️ 아키텍처

```
GitLab Push (dev)
    ↓
.gitlab-ci.yml (변경 감지)
    ↓
├─ front/** 변경 → trigger_frontend_dev → Jenkins (frontend-dev)
└─ back/** 변경  → trigger_backend_dev  → Jenkins (backend-dev)
   ai/** 변경   ↗
```

---

## 📂 디렉토리별 트리거 규칙

### DEV 환경 (dev 브랜치)

| 변경 디렉토리 | 실행 Job | Jenkins Pipeline |
|-------------|---------|-----------------|
| `front/**/*` | `trigger_frontend_dev` | `Jenkinsfile.frontend-dev` |
| `back/**/*` | `trigger_backend_dev` | `Jenkinsfile.backend-dev` |
| `ai/**/*` | `trigger_backend_dev` | `Jenkinsfile.backend-dev` |

### PROD 환경 (master/main 브랜치)

| 변경 디렉토리 | 실행 Job | Jenkins Pipeline |
|-------------|---------|-----------------|
| `front/**/*` | `trigger_frontend_prod` | `Jenkinsfile.frontend-prod` |
| `back/**/*` | `trigger_backend_prod` | `Jenkinsfile.backend-prod` |
| `ai/**/*` | `trigger_backend_prod` | `Jenkinsfile.backend-prod` |

---

## ⚙️ 설정 방법

### 1. GitLab CI/CD Variables 설정

GitLab 프로젝트 > Settings > CI/CD > Variables에 다음 변수를 추가:

```
JENKINS_URL = http://your-jenkins-server:8080
```

**예시:**
```
JENKINS_URL = http://k13e102.p.ssafy.io:9090
```

### 2. Jenkins Webhook Token 확인

각 Jenkinsfile에 설정된 webhook token과 일치하는지 확인:

- **Frontend DEV**: `gitlab-webhook-secret-fe-dev`
- **Backend DEV**: `gitlab-webhook-secret-be-dev`
- **Frontend PROD**: `gitlab-webhook-secret-fe-prod`
- **Backend PROD**: `gitlab-webhook-secret-be-prod`

위치: `infra/jenkins/pipelines/Jenkinsfile.*-dev` 파일의 `token:` 항목

### 3. GitLab Runner 설정

GitLab Runner가 `docker` 태그로 등록되어 있어야 합니다.

```bash
# Runner 등록 확인
gitlab-runner list

# docker 태그가 없다면 추가
gitlab-runner register --tag-list docker
```

---

## 🔍 동작 예시

### 시나리오 1: Frontend만 변경

```bash
git checkout dev
# front/src/components/Header.tsx 수정
git add front/
git commit -m "feat: Update header component"
git push origin dev
```

**결과:**
- ✅ `trigger_frontend_dev` 실행 → Jenkins frontend-dev 빌드
- ❌ `trigger_backend_dev` 실행 안 함 (변경 없음)

### 시나리오 2: Backend만 변경

```bash
git checkout dev
# back/src/main/java/com/sixsense/controller/UserController.java 수정
git add back/
git commit -m "feat: Add user API"
git push origin dev
```

**결과:**
- ❌ `trigger_frontend_dev` 실행 안 함 (변경 없음)
- ✅ `trigger_backend_dev` 실행 → Jenkins backend-dev 빌드

### 시나리오 3: Frontend + Backend 동시 변경

```bash
git checkout dev
# front와 back 모두 수정
git add .
git commit -m "feat: Add new feature"
git push origin dev
```

**결과:**
- ✅ `trigger_frontend_dev` 실행 → Jenkins frontend-dev 빌드
- ✅ `trigger_backend_dev` 실행 → Jenkins backend-dev 빌드
- 두 빌드가 **병렬로** 독립적으로 실행됨

---

## 🐛 트러블슈팅

### 문제 1: Job이 실행되지 않음

**원인**: GitLab Runner가 없거나 비활성화됨

**해결:**
```bash
# Runner 상태 확인
gitlab-runner verify

# Runner 재시작
gitlab-runner restart
```

### 문제 2: Jenkins webhook 실패

**원인**: JENKINS_URL이 잘못 설정됨

**해결:**
1. GitLab > Settings > CI/CD > Variables에서 `JENKINS_URL` 확인
2. Jenkins가 실제로 접근 가능한지 확인
   ```bash
   curl -I http://your-jenkins-server:8080
   ```

### 문제 3: 변경사항이 있는데도 Job이 스킵됨

**원인**: `.gitlab-ci.yml`의 `changes` 경로가 잘못됨

**해결:**
```yaml
# 올바른 경로 예시
changes:
  - front/**/*  # front 디렉토리 아래 모든 파일
  - back/**/*   # back 디렉토리 아래 모든 파일
```

### 문제 4: 중복 Job 실행

**원인**: Jenkins에서 기존 webhook이 여전히 활성화됨

**해결:**
1. `Jenkinsfile.backend`와 `Jenkinsfile.frontend`의 triggers가 주석 처리되었는지 확인
2. Jenkins UI에서 해당 job의 "Build Triggers" 설정 확인

---

## 📊 파이프라인 흐름도

```mermaid
graph TD
    A[Git Push to dev] --> B{변경된 디렉토리}
    B -->|front/**| C[trigger_frontend_dev]
    B -->|back/** or ai/**| D[trigger_backend_dev]
    C --> E[Jenkins Webhook]
    D --> F[Jenkins Webhook]
    E --> G[Jenkinsfile.frontend-dev]
    F --> H[Jenkinsfile.backend-dev]
    G --> I[Docker Build]
    H --> J[Docker Build]
    I --> K[Deploy to DEV]
    J --> K
```

---

## 🚀 성능 개선 효과

### Before (모든 변경 시 전체 빌드)
```
front 변경 → frontend + backend 모두 빌드 (약 15분)
back 변경  → frontend + backend 모두 빌드 (약 15분)
```

### After (선택적 빌드)
```
front 변경 → frontend만 빌드 (약 5분)
back 변경  → backend만 빌드 (약 8분)
```

**시간 절약**: 평균 **50-60% 빌드 시간 단축**

---

## 📝 관련 파일

- `.gitlab-ci.yml` - GitLab CI/CD 파이프라인 정의
- `infra/jenkins/pipelines/Jenkinsfile.frontend-dev` - Frontend DEV 빌드
- `infra/jenkins/pipelines/Jenkinsfile.backend-dev` - Backend DEV 빌드
- `infra/jenkins/pipelines/Jenkinsfile.frontend-prod` - Frontend PROD 빌드
- `infra/jenkins/pipelines/Jenkinsfile.backend-prod` - Backend PROD 빌드

---

## 🔗 참고 문서

- [GitLab CI/CD Rules Documentation](https://docs.gitlab.com/ee/ci/yaml/#rules)
- [GitLab CI/CD Changes Documentation](https://docs.gitlab.com/ee/ci/yaml/#ruleschanges)
- [Jenkins Generic Webhook Trigger Plugin](https://plugins.jenkins.io/generic-webhook-trigger/)

---

**마지막 업데이트**: 2025-11-18
