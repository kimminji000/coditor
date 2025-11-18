# 개발 환경용 Dockerfile
FROM gradle:8-jdk17 AS build

WORKDIR /app

# ========================================
# 1단계: Gradle 설정 파일 복사 (캐싱 레이어)
# build.gradle 변경 시에만 재실행됨
# ========================================
COPY build.gradle settings.gradle gradle.properties ./
COPY gradle ./gradle

# ========================================
# 2단계: 의존성 다운로드 (BuildKit 캐시 마운트)
# build.gradle 변경 시에만 재실행됨
# 캐시 위치: /root/.gradle (BuildKit이 자동 관리)
# ========================================
RUN --mount=type=cache,id=gradle-dev-deps,target=/root/.gradle \
    gradle dependencies --no-daemon

# ========================================
# 3단계: 캐시 무효화 포인트 (Git commit hash)
# Git commit이 변경되면 여기서부터 재실행됨
# 이를 통해 코드 변경이 100% 반영됨
# ========================================
ARG CACHEBUST=unknown
RUN echo "🔨 Build triggered by Git commit: ${CACHEBUST}"

# ========================================
# 4단계: 소스 복사 및 빌드 (항상 재실행)
# 코드 변경이 항상 반영됨
# ========================================
COPY src ./src
RUN --mount=type=cache,id=gradle-dev-build,target=/root/.gradle \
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
