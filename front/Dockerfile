# syntax=docker/dockerfile:1
# 개발 환경용 Dockerfile
FROM node:20-alpine

WORKDIR /app

# 의존성 설치 (BuildKit cache mount로 npm 캐시 재사용)
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm install

# 소스 복사
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
