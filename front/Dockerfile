# syntax=docker/dockerfile:1
# 개발 환경용 Dockerfile
FROM node:20-alpine

WORKDIR /app

# curl 설치 (health check용)
RUN apk add --no-cache curl

# 의존성 설치 (BuildKit cache mount로 npm 캐시 재사용)
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --prefer-offline --no-audit

# 소스 복사
COPY . .

# Entrypoint 스크립트 복사
COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 5173

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
