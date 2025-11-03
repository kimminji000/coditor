# Jenkins Blue-Green 배포 가이드

## 📋 개요

Jenkins에서 Blue-Green 배포를 자동화하는 세 가지 파이프라인을 제공합니다.

## 🚀 파이프라인 종류

### 1. **Jenkinsfile.backend** (기존 수정)
- 백엔드 배포 시 자동으로 Blue/Green 전환 가능
- `AUTO_SWITCH` 파라미터로 트래픽 자동 전환 제어

### 2. **Jenkinsfile.blue-green** (전체 시스템)
- 백엔드, 프론트엔드, AI 서비스 통합 Blue-Green 배포
- 컴포넌트별 선택적 배포 가능
- 자동 롤백 기능 포함

### 3. **Jenkinsfile.switch-traffic** (트래픽 전환 전용)
- 이미 배포된 환경 간 빠른 전환
- 10분 이내 완료
- 최소한의 검증으로 신속한 전환

## 🔧 Jenkins Job 설정 방법

### 1. 새 Job 생성

```
1. Jenkins 대시보드 → "New Item"
2. 이름 입력: "Blue-Green-Deployment"
3. "Pipeline" 선택
4. OK 클릭
```

### 2. Pipeline 설정

**General 섹션:**
- ✅ This project is parameterized
- ✅ Do not allow concurrent builds

**Pipeline 섹션:**
```groovy
// Pipeline script from SCM 선택
SCM: Git
Repository URL: https://your-gitlab.com/your-repo.git
Branch: */main
Script Path: infra/jenkins/pipelines/Jenkinsfile.blue-green
```

### 3. 파라미터 자동 생성

첫 번째 빌드 실행 시 파라미터가 자동으로 생성됩니다:
```bash
Build with Parameters → Build
```

## 📝 사용 시나리오

### 시나리오 1: 완전 자동화 배포 (개발)

```bash
# Jenkins에서 실행
1. Job: Blue-Green-Deployment
2. Parameters:
   - DEPLOY_ENV: dev
   - TARGET_COLOR: green
   - DEPLOY_COMPONENT: all
   - BUILD_IMAGES: ✅
   - AUTO_SWITCH_TRAFFIC: ✅
   - RUN_TESTS: ✅
3. Build 클릭
```

### 시나리오 2: 운영 배포 (수동 승인)

```bash
# Jenkins에서 실행
1. Job: Blue-Green-Deployment
2. Parameters:
   - DEPLOY_ENV: prod
   - TARGET_COLOR: green
   - DEPLOY_COMPONENT: all
   - BUILD_IMAGES: ✅
   - AUTO_SWITCH_TRAFFIC: ✅  # 수동 승인 필요
   - RUN_TESTS: ✅
3. Build 클릭
4. 승인 대기 → Approve
```

### 시나리오 3: 빠른 트래픽 전환

```bash
# Jenkins에서 실행
1. Job: Switch-Traffic
2. Parameters:
   - ENVIRONMENT: prod
   - TARGET_COLOR: blue  # 이전 버전으로 롤백
   - SKIP_HEALTH_CHECK: ❌
3. Build 클릭
```

### 시나리오 4: 부분 배포 (AI 서비스만)

```bash
# Jenkins에서 실행
1. Job: Blue-Green-Deployment
2. Parameters:
   - DEPLOY_ENV: dev
   - TARGET_COLOR: green
   - DEPLOY_COMPONENT: ai  # AI 서비스만
   - BUILD_IMAGES: ✅
   - AUTO_SWITCH_TRAFFIC: ✅
```

## 🔄 Blue-Green 전환 프로세스

```mermaid
graph LR
    A[Blue Active] --> B[Deploy to Green]
    B --> C[Health Check]
    C --> D{Healthy?}
    D -->|Yes| E[Switch Traffic]
    D -->|No| F[Keep Blue Active]
    E --> G[Green Active]
    G --> H[Optional: Stop Blue]
```

## 🛠 수동 명령어 (긴급 상황)

Jenkins를 통하지 않고 직접 실행이 필요한 경우:

```bash
# SSH로 서버 접속
ssh ubuntu@your-server

# Blue로 전환 (개발)
cd /home/ubuntu/S13P31E102/infra/nginx/scripts
./switch-blue-green.sh blue dev

# Green으로 전환 (운영)
./switch-blue-green.sh green prod

# 현재 상태 확인
grep "upstream.*active" /home/ubuntu/S13P31E102/infra/nginx/conf.d/*.conf
```

## 📊 모니터링

### Jenkins에서 확인
- Build History에서 성공/실패 확인
- Console Output에서 상세 로그 확인
- Build Description에 현재 활성 환경 표시

### 실제 서비스 확인
```bash
# 개발 환경
curl -k https://dev.ssarchive.site/health
curl -k https://dev.ssarchive.site/api/actuator/health

# 운영 환경
curl -k https://ssarchive.site/health
curl -k https://ssarchive.site/api/actuator/health
```

### Docker 상태 확인
```bash
# 컨테이너 상태
docker ps | grep -E "(blue|green)"

# Nginx 로그
docker logs nginx-dev --tail 50
docker logs nginx-prod --tail 50
```

## 🚨 문제 해결

### 1. 헬스체크 실패

```bash
# 수동으로 컨테이너 재시작
docker restart spring-boot-green-dev
docker restart fastapi-green-dev
docker restart react-green-dev
```

### 2. 트래픽 전환 실패

```bash
# 백업에서 복원
cd /home/ubuntu/S13P31E102/infra/nginx/conf.d
ls -lt *.backup.*  # 백업 목록
cp dev.conf.backup.20241103_123456 dev.conf
docker exec nginx-dev nginx -s reload
```

### 3. Jenkins Job 실패

```bash
# Jenkins 로그 확인
docker logs jenkins-dev --tail 100

# Jenkins 재시작
docker restart jenkins-dev
```

## 🔐 보안 고려사항

1. **운영 환경 접근 제한**
   - Jenkins 접근 IP 제한
   - 운영 배포 시 수동 승인 필수
   - Audit 로그 활성화

2. **백업 정책**
   - 자동 백업 생성
   - 30일 이상 백업 자동 삭제
   - 중요 배포 전 수동 백업

3. **롤백 전략**
   - 자동 롤백 옵션 제공
   - 이전 버전 컨테이너 유지
   - 빠른 수동 전환 가능

## 📈 Best Practices

1. **개발 환경에서 먼저 테스트**
   ```
   dev → green 배포 → 테스트 → prod → green 배포
   ```

2. **단계적 배포**
   ```
   Backend → AI Service → Frontend
   ```

3. **피크 시간 피하기**
   - 운영 배포는 트래픽이 적은 시간대에
   - 헬스체크 충분히 수행

4. **모니터링 확인**
   - 배포 후 최소 10분간 모니터링
   - 에러 로그 확인
   - 성능 메트릭 확인

## 📚 참고 자료

- [Nginx 설정 가이드](../nginx/README.md)
- [Docker Compose 설정](../docker-compose.dev.yml)
- [헬스체크 스크립트](../scripts/health-check.sh)