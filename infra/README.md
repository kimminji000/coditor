# 인프라 설정

> SSARCHIVE 프로젝트 개발/운영 환경 인프라 구성

## 📁 디렉토리 구조

```
infra/
├── docker-compose.dev.yml      # 개발 환경 Docker Compose
├── docker-compose.prod.yml     # 운영 환경 Docker Compose (작성 중)
├── .env.dev                    # 개발 환경 변수
├── .env.prod                   # 운영 환경 변수
├── nginx/                      # Nginx 리버스 프록시 설정
│   ├── Dockerfile
│   ├── conf.d/
│   │   └── dev.conf           # 개발 환경 nginx 설정
│   └── certs/                 # SSL 인증서 저장
├── jenkins/                    # Jenkins CI/CD 설정
│   ├── Dockerfile
│   ├── plugins.txt
│   └── init.groovy.d/
├── monitoring/                 # 모니터링 스택 (ELK)
│   ├── elasticsearch/
│   ├── logstash/
│   └── kibana/
├── scripts/                    # 자동화 스크립트
│   └── setup-ssl-certificates.sh
└── docs/                       # 문서
    ├── SSL_CERTIFICATE_SETUP.md
    └── SERVER_PORTING_GUIDE.md
```

## 🚀 빠른 시작

### 1. 사전 준비

```bash
# Docker 및 Docker Compose 설치 확인
docker --version
docker compose version

# 환경 변수 파일 설정
cp .env.dev.example .env.dev
vim .env.dev  # 실제 값으로 수정
```

### 2. Docker 네트워크 생성

```bash
docker network create unified-dev-network
```

### 3. 서비스 실행

```bash
# 모든 서비스 시작
docker compose -f docker-compose.dev.yml up -d

# 특정 서비스만 시작
docker compose -f docker-compose.dev.yml up -d nginx mysql-dev redis-dev

# 로그 확인
docker compose -f docker-compose.dev.yml logs -f
```

### 4. SSL 인증서 설정

```bash
# 자동 설치 (권장)
./scripts/setup-ssl-certificates.sh

# DNS 설정 후 실행
# - dev.ssarchive.site
# - n8n.ssarchive.site
# - redis.ssarchive.site
```

## 🌐 서비스 접속 정보

### 개발 환경 (dev.ssarchive.site)

| 서비스 | URL | 설명 |
|--------|-----|------|
| 프론트엔드 | https://dev.ssarchive.site/ | React 애플리케이션 |
| 백엔드 API | https://dev.ssarchive.site/api/ | Spring Boot REST API |
| AI API | https://dev.ssarchive.site/api/ai/ | FastAPI AI 서비스 |
| Jenkins | https://dev.ssarchive.site/jenkins/ | CI/CD 파이프라인 |
| Kibana | https://dev.ssarchive.site/kibana/ | 로그 분석 |
| RabbitMQ | https://dev.ssarchive.site/rabbitmq/ | 메시지 큐 관리 |
| Adminer | https://dev.ssarchive.site/adminer/ | DB 관리 도구 |

### 서브도메인 서비스

| 서비스 | URL | 설명 |
|--------|-----|------|
| n8n | https://n8n.ssarchive.site/ | 워크플로우 자동화 |
| Redis Insight | https://redis.ssarchive.site/ | Redis 모니터링 |

### 포트 접근 (개발용)

| 서비스 | 포트 | 용도 |
|--------|------|------|
| MySQL | 13306 | 데이터베이스 |
| Redis | 16379 | 캐시 |
| Elasticsearch | 19200 | 검색 엔진 |
| RabbitMQ | 15672 | 메시지 큐 |

## 📚 주요 문서

### 신규 서버 구축
- **[서버 포팅 가이드](./docs/SERVER_PORTING_GUIDE.md)** - 새 서버에 전체 인프라 구축

### SSL 인증서
- **[SSL 인증서 설정](./docs/SSL_CERTIFICATE_SETUP.md)** - Let's Encrypt 인증서 발급 및 관리

### CI/CD 파이프라인
- **[GitLab CI/CD 설정 가이드](./gitlab/README-GitLab-CI.md)** - GitLab CI/CD를 통한 선택적 빌드 설정
- **[Jenkins 빌드 캐싱 가이드](./jenkins/README-BuildCache.md)** - 빌드 속도 최적화 방법
- **[Blue-Green 배포 가이드](./jenkins/README-BlueGreen.md)** - 무중단 배포 전략

## 🛠 주요 명령어

### Docker Compose

```bash
# 서비스 시작
docker compose -f docker-compose.dev.yml up -d

# 서비스 중지
docker compose -f docker-compose.dev.yml down

# 서비스 재시작
docker compose -f docker-compose.dev.yml restart [서비스명]

# 특정 서비스만 재생성
docker compose -f docker-compose.dev.yml up -d --force-recreate [서비스명]

# 로그 확인
docker compose -f docker-compose.dev.yml logs -f [서비스명]

# 컨테이너 상태 확인
docker compose -f docker-compose.dev.yml ps
```

### SSL 인증서

```bash
# 자동 발급 (권장)
./scripts/setup-ssl-certificates.sh

# 수동 발급
docker compose -f docker-compose.dev.yml exec certbot certbot certonly \
  --webroot --webroot-path=/var/www/certbot \
  --email your-email@example.com --agree-tos --no-eff-email \
  -d n8n.ssarchive.site

# 인증서 갱신
docker compose -f docker-compose.dev.yml exec certbot certbot renew

# 인증서 상태 확인
docker compose -f docker-compose.dev.yml exec certbot certbot certificates
```

### 데이터베이스

```bash
# MySQL 접속
docker exec -it mysql-dev mysql -u root -p

# 백업
docker exec mysql-dev mysqldump -u root -p[password] ssarchive_db > backup.sql

# 복구
docker exec -i mysql-dev mysql -u root -p[password] ssarchive_db < backup.sql
```

### 로그 및 모니터링

```bash
# 컨테이너 로그 실시간 확인
docker compose -f docker-compose.dev.yml logs -f

# 특정 서비스 로그
docker compose -f docker-compose.dev.yml logs -f nginx
docker compose -f docker-compose.dev.yml logs -f spring-boot-blue

# 리소스 사용량 확인
docker stats

# 디스크 사용량
docker system df
```

## 🔧 환경 변수

`.env.dev` 파일에서 설정하는 주요 환경 변수:

### 데이터베이스
- `MYSQL_ROOT_PASSWORD`: MySQL root 비밀번호
- `MYSQL_DATABASE`: 데이터베이스 이름
- `MYSQL_USER`: 애플리케이션 사용자
- `MYSQL_PASSWORD`: 애플리케이션 비밀번호

### Redis
- `REDIS_PASSWORD`: Redis 비밀번호

### Elasticsearch
- `ELASTICSEARCH_PASSWORD`: Elasticsearch 비밀번호

### 애플리케이션
- `SPRING_PROFILE`: Spring Boot 프로파일
- `FASTAPI_ENV`: FastAPI 환경
- `REACT_APP_API_URL`: 프론트엔드 API URL

### 외부 서비스
- `GPT_URL`, `CLAUDE_URL`: AI 서비스 URL
- `GMS_API_KEY`: 외부 API 키

## 🏗 아키텍처

### Blue-Green 배포

개발 환경은 Blue-Green 배포 전략을 사용합니다:
- **Blue 환경**: 기본 활성 환경
- **Green 환경**: 테스트 및 전환 대기 환경

nginx에서 upstream 설정을 변경하여 무중단 배포 가능

### 서비스 구성

```
                    ┌─────────────┐
                    │   Certbot   │
                    └─────────────┘
                           │
                    ┌─────────────┐
                    │    Nginx    │ (리버스 프록시)
                    └─────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│   Frontend    │  │   Backend     │  │    AI API     │
│   (React)     │  │ (Spring Boot) │  │   (FastAPI)   │
│  Blue/Green   │  │  Blue/Green   │  │  Blue/Green   │
└───────────────┘  └───────────────┘  └───────────────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│     MySQL     │  │     Redis     │  │ Elasticsearch │
└───────────────┘  └───────────────┘  └───────────────┘
```

### 관리 도구

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Jenkins   │  │    Kibana   │  │   RabbitMQ  │
│   (CI/CD)   │  │    (로그)    │  │   (메시지)   │
└─────────────┘  └─────────────┘  └─────────────┘

┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│     n8n     │  │   Redis     │  │   Adminer   │
│ (워크플로우)  │  │  Insight    │  │    (DB)     │
└─────────────┘  └─────────────┘  └─────────────┘
```

## 🔐 보안

### SSL/TLS
- Let's Encrypt 무료 인증서 사용
- 자동 갱신 설정 (certbot 컨테이너)
- TLS 1.2/1.3 사용

### 네트워크
- 내부 Docker 네트워크 격리
- nginx를 통한 외부 접근 제어
- 불필요한 포트 차단

### 인증
- 각 서비스별 독립적인 인증
- 환경 변수로 비밀정보 관리
- 강력한 비밀번호 정책

## 📝 스크립트

### setup-ssl-certificates.sh

SSL 인증서를 자동으로 발급하는 스크립트

**기능:**
- 여러 도메인 일괄 발급
- 기존 인증서 확인 및 갱신
- nginx 자동 재시작
- 발급 결과 확인

**사용법:**
```bash
cd /home/ubuntu/S13P31E102/infra
./scripts/setup-ssl-certificates.sh
```

## 🐛 문제 해결

### 컨테이너가 시작되지 않을 때

```bash
# 로그 확인
docker compose -f docker-compose.dev.yml logs [서비스명]

# 컨테이너 재시작
docker compose -f docker-compose.dev.yml restart [서비스명]

# 완전 재시작
docker compose -f docker-compose.dev.yml down
docker compose -f docker-compose.dev.yml up -d
```

### SSL 인증서 문제

[SSL_CERTIFICATE_SETUP.md](./docs/SSL_CERTIFICATE_SETUP.md) 문서의 문제 해결 섹션 참조

### 네트워크 문제

```bash
# Docker 네트워크 확인
docker network ls
docker network inspect unified-dev-network

# 네트워크 재생성
docker network rm unified-dev-network
docker network create unified-dev-network
```

## 🔄 업데이트

### 애플리케이션 업데이트

```bash
# 코드 변경 후
git pull origin dev

# 컨테이너 재빌드
docker compose -f docker-compose.dev.yml build [서비스명]
docker compose -f docker-compose.dev.yml up -d --force-recreate [서비스명]
```

### 시스템 업데이트

```bash
# Docker 이미지 업데이트
docker compose -f docker-compose.dev.yml pull
docker compose -f docker-compose.dev.yml up -d

# 불필요한 이미지 정리
docker image prune -a
```

## 📞 지원

문제 발생 시:
1. 본 README의 [문제 해결](#문제-해결) 섹션 확인
2. [문서](./docs/) 디렉토리의 관련 가이드 확인
3. 컨테이너 로그 확인
4. 팀 내 인프라 담당자에게 문의

## 📄 라이선스

이 프로젝트는 SSAFY 13기 특화 프로젝트의 일부입니다.

---

**최종 업데이트:** 2025-11-06
