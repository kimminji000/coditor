# 개발 환경용 Dockerfile
FROM gradle:8-jdk17 AS build

# 캐시 무효화를 위한 빌드 인자
ARG CACHEBUST=1

WORKDIR /app

# Gradle 설정 파일 복사 (캐싱 최적화)
COPY build.gradle settings.gradle gradle.properties ./
COPY gradle ./gradle

# 의존성 다운로드 (BuildKit 캐시 마운트 사용)
RUN --mount=type=cache,target=/root/.gradle \
    gradle dependencies --no-daemon

# 소스 복사 및 빌드 (BuildKit 캐시 마운트로 증분 컴파일)
# CACHEBUST로 캐시 무효화
RUN echo "Build time: ${CACHEBUST}"
COPY src ./src
RUN --mount=type=cache,target=/root/.gradle \
    --mount=type=cache,target=/app/build \
    gradle bootJar -x test --no-daemon && \
    cp build/libs/*.jar app.jar

FROM eclipse-temurin:17-jre-alpine

# Install wget for health checks
RUN apk add --no-cache wget

WORKDIR /app

# 빌드된 JAR 파일 복사
COPY --from=build /app/app.jar app.jar

# 헬스체크
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=5 \
    CMD wget --quiet --tries=1 --spider http://localhost:8080/api/actuator/health || exit 1

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
