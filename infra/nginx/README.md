# Nginx Configuration for Blue-Green Deployment

## 📁 파일 구조

```
nginx/
├── conf.d/
│   ├── default.conf      # 현재 활성 설정 (심볼릭 링크)
│   ├── dev.conf          # 개발 환경 설정
│   ├── prod.conf         # 운영 환경 설정
│   └── ssl-params.conf   # SSL 파라미터 설정
├── scripts/
│   ├── init-nginx-config.sh    # 환경 초기화 스크립트
│   ├── switch-blue-green.sh     # Blue/Green 전환 스크립트
│   └── reload-nginx.sh          # Nginx 리로드 스크립트
├── templates/                   # Nginx 템플릿 (레거시)
└── Dockerfile
```

## 🚀 초기 설정

### 1. 환경별 초기화

```bash
# 개발 환경 초기화
cd /home/ubuntu/S13P31E102/infra/nginx/scripts
./init-nginx-config.sh dev

# 운영 환경 초기화
./init-nginx-config.sh prod
```

### 2. Docker Compose 실행

```bash
# 개발 환경
cd /home/ubuntu/S13P31E102/infra
docker-compose -f docker-compose.dev.yml up -d

# 운영 환경
docker-compose -f docker-compose.prod.yml up -d
```

## 🔄 Blue-Green 배포

### Blue에서 Green으로 전환

```bash
# 개발 환경에서 Green으로 전환
./switch-blue-green.sh green dev

# 운영 환경에서 Green으로 전환
./switch-blue-green.sh green prod
```

### Green에서 Blue로 전환

```bash
# 개발 환경에서 Blue로 전환
./switch-blue-green.sh blue dev

# 운영 환경에서 Blue로 전환
./switch-blue-green.sh blue prod
```

## 🔧 설정 상세

### 개발 환경 (dev.conf)

- **도메인**: dev.ssarchive.site
- **컨테이너 접미사**: -dev
- **React 포트**: 5173 (개발 서버)
- **관리 도구 접근 가능**:
  - Jenkins: /jenkins/
  - Kibana: /kibana/
  - RabbitMQ: /rabbitmq/
  - n8n: /n8n/
  - Redis Insight: /redis-insight/
  - Adminer: /adminer/

### 운영 환경 (prod.conf)

- **도메인**: ssarchive.site, www.ssarchive.site
- **컨테이너 접미사**: 없음
- **React 포트**: 80 (정적 빌드)
- **관리 도구 접근 제한**:
  - Jenkins: IP 제한 가능
  - Kibana: 인증 필요
  - Actuator: 내부 네트워크만 접근

## 📊 현재 상태 확인

### 활성 환경 확인

```bash
# 현재 어떤 설정이 활성화되어 있는지 확인
ls -la /home/ubuntu/S13P31E102/infra/nginx/conf.d/default.conf
```

### 컨테이너 상태 확인

```bash
# 개발 환경
docker ps | grep -E "(nginx-dev|spring-boot-.*-dev|fastapi-.*-dev|react-.*-dev)"

# 운영 환경
docker ps | grep -E "(nginx-prod|spring-boot-(blue|green)|fastapi-(blue|green)|react-(blue|green))"
```

### 헬스체크

```bash
# 개발 환경
curl -k https://dev.ssarchive.site/health
curl -k https://dev.ssarchive.site/api/actuator/health
curl -k https://dev.ssarchive.site/api/ai/health

# 운영 환경
curl -k https://ssarchive.site/health
curl -k https://ssarchive.site/api/actuator/health
curl -k https://ssarchive.site/api/ai/health
```

## 🔄 롤백 방법

Blue-Green 전환 중 문제가 발생한 경우:

```bash
# 백업 파일 목록 확인
ls -la /home/ubuntu/S13P31E102/infra/nginx/conf.d/*.backup.*

# 백업에서 복원 (예시)
cp /home/ubuntu/S13P31E102/infra/nginx/conf.d/dev.conf.backup.20241103_123456 \
   /home/ubuntu/S13P31E102/infra/nginx/conf.d/dev.conf

# Nginx 리로드
docker exec nginx-dev nginx -s reload  # 개발
docker exec nginx-prod nginx -s reload # 운영
```

## ⚠️ 주의사항

1. **SSL 인증서**: 운영 환경은 ssarchive.site용 SSL 인증서가 필요합니다.
2. **포트 충돌**: 개발과 운영 환경을 동시에 실행할 때 포트 충돌에 주의하세요.
3. **헬스체크**: Blue-Green 전환 후 반드시 헬스체크를 수행하세요.
4. **백업**: 설정 변경 전 항상 백업이 자동 생성됩니다.

## 🐛 문제 해결

### Nginx가 시작되지 않는 경우

```bash
# 설정 검증
docker exec nginx-dev nginx -t
docker exec nginx-prod nginx -t

# 로그 확인
docker logs nginx-dev
docker logs nginx-prod
```

### 502 Bad Gateway 오류

- 백엔드 컨테이너가 실행 중인지 확인
- 컨테이너 이름이 upstream 설정과 일치하는지 확인
- 네트워크 연결 확인

### Blue-Green 전환이 작동하지 않는 경우

- 스크립트 실행 권한 확인
- 대상 컨테이너가 실행 중인지 확인
- 헬스체크 결과 확인