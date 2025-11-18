# 개발 환경용 Dockerfile
FROM gradle:8-jdk17 AS build

WORKDIR /app

# Gradle 설정 파일 복사 (캐싱 최적화)
COPY build.gradle settings.gradle gradle.properties ./
COPY gradle ./gradle

# 의존성 다운로드 (BuildKit 캐시 마운트 사용)
# 이 레이어는 build.gradle이 바뀌지 않으면 캐시 재사용
RUN --mount=type=cache,id=gradle-deps,target=/root/.gradle \
    gradle dependencies --no-daemon

# 캐시 무효화를 위한 빌드 인자 (소스 복사 직전)
# Git commit이 바뀌면 여기서부터 캐시 무효화 → 코드 변경 항상 반영
ARG CACHEBUST=1
RUN echo "Build cache bust: ${CACHEBUST}"

# 소스 복사 및 빌드 (BuildKit 캐시 마운트로 증분 컴파일)
COPY src ./src
RUN --mount=type=cache,id=gradle-build,target=/root/.gradle \
    --mount=type=cache,id=gradle-output,target=/app/build \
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
