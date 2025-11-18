# syntax=docker/dockerfile:1
# 개발 환경용 Dockerfile
FROM node:20-alpine

# 캐시 무효화를 위한 빌드 인자
ARG CACHEBUST=1

WORKDIR /app

# curl 설치 (health check용)
RUN apk add --no-cache curl

# 의존성 설치 (BuildKit cache mount로 npm 캐시 재사용)
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --prefer-offline --no-audit

# 소스 복사 (CACHEBUST로 캐시 무효화)
RUN echo "Build time: ${CACHEBUST}"
COPY . .

# Vite 캐시 정리 (빌드 시 깨끗한 상태 보장)
RUN rm -rf node_modules/.vite .vite 2>/dev/null || true

# Entrypoint 스크립트 복사
COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 5173

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
