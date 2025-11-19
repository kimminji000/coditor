#!/bin/bash
# Blue-Green 배포 헬스체크 스크립트
# 사용법: ./health-check.sh [blue|green] [dev|prod] [BE|FE|ALL]

set -e

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 환경 변수
TARGET_ENV=$1
DEPLOY_ENV=${2:-dev}  # 기본값은 dev
CHECK_TYPE=${3:-ALL}  # 기본값은 ALL (BE/FE/ALL)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

# 기본값 설정 (인자가 없으면 현재 활성 환경 체크)
if [ -z "$TARGET_ENV" ]; then
    ACTIVE_ENV_FILE="${PROJECT_ROOT}/nginx/conf.d/active-env.conf"
    if [ -f "$ACTIVE_ENV_FILE" ]; then
        TARGET_ENV=$(grep 'set $active_env' "$ACTIVE_ENV_FILE" | awk -F'"' '{print $2}')
    else
        TARGET_ENV="blue"
    fi
fi

# 사용법 출력
usage() {
    echo "Usage: $0 [blue|green] [dev|prod] [BE|FE|ALL]"
    echo "  blue   - Check Blue environment health"
    echo "  green  - Check Green environment health"
    echo "  dev    - Development environment (default)"
    echo "  prod   - Production environment"
    echo "  BE     - Check Backend only (Spring Boot + FastAPI)"
    echo "  FE     - Check Frontend only (React)"
    echo "  ALL    - Check all services (default)"
    echo "  (no arg) - Check currently active environment"
    exit 1
}

# 인자 검증
if [ "$TARGET_ENV" != "blue" ] && [ "$TARGET_ENV" != "green" ]; then
    echo -e "${RED}Error: Invalid environment. Must be 'blue' or 'green'${NC}"
    usage
fi

# 체크 타입 검증
CHECK_TYPE=$(echo "$CHECK_TYPE" | tr '[:lower:]' '[:upper:]')  # 대문자로 변환
if [ "$CHECK_TYPE" != "BE" ] && [ "$CHECK_TYPE" != "FE" ] && [ "$CHECK_TYPE" != "ALL" ]; then
    echo -e "${RED}Error: Invalid check type. Must be 'BE', 'FE', or 'ALL'${NC}"
    usage
fi

echo -e "${YELLOW}========================================${NC}"
echo -e "${YELLOW}Health Check for ${TARGET_ENV} environment (${DEPLOY_ENV})${NC}"
echo -e "${YELLOW}Check Type: ${CHECK_TYPE}${NC}"
echo -e "${YELLOW}========================================${NC}"
echo ""

# 헬스체크 결과 저장
HEALTH_CHECK_FAILED=0

# 컨테이너 이름 suffix 결정
# Prod 환경: -prod suffix (예: spring-boot-blue-prod)
# Dev 환경: -dev suffix (예: spring-boot-blue-dev)
if [ "$DEPLOY_ENV" = "prod" ]; then
    CONTAINER_SUFFIX="-prod"
    REACT_PORT="80"
else
    CONTAINER_SUFFIX="-dev"
    REACT_PORT="5173"
fi

# 헬스체크 함수 (Exponential Backoff 적용)
check_service() {
    local service_name=$1
    local container_name=$2
    local health_command=$3
    local max_retries=${4:-10}

    echo -n "Checking ${service_name} (${container_name})... "

    # 컨테이너 실행 확인
    if ! docker ps --format '{{.Names}}' | grep -q "^${container_name}$"; then
        echo -e "${RED}NOT RUNNING${NC}"
        HEALTH_CHECK_FAILED=1
        return 1
    fi

    # Exponential Backoff 간격 배열 (초 단위)
    # Spring Boot용: 5초 간격으로 시작하여 점진적 증가
    local intervals=(5 5 5 5 8 8 8 10 10 10 10 10 10 10 10 10 10 10 10 10)

    # 헬스체크 실행 (재시도)
    local retry_count=0
    while [ $retry_count -lt $max_retries ]; do
        if eval "$health_command" > /dev/null 2>&1; then
            if [ $retry_count -gt 0 ]; then
                echo -e "${GREEN}HEALTHY${NC} (after ${retry_count} retries)"
            else
                echo -e "${GREEN}HEALTHY${NC}"
            fi
            return 0
        fi

        retry_count=$((retry_count + 1))
        if [ $retry_count -lt $max_retries ]; then
            echo -n "."
            # Exponential Backoff: 인덱스가 배열 크기를 넘으면 마지막 값 사용
            local interval_index=$((retry_count - 1))
            if [ $interval_index -ge ${#intervals[@]} ]; then
                interval_index=$((${#intervals[@]} - 1))
            fi
            local retry_interval=${intervals[$interval_index]}
            sleep $retry_interval
        fi
    done

    echo -e "${RED}UNHEALTHY${NC} (failed after ${max_retries} attempts)"
    HEALTH_CHECK_FAILED=1
    return 1
}

# 1. Spring Boot 헬스체크 (최대 20회 재시도, Exponential Backoff 적용)
# 예상 최대 대기 시간: 5+5+5+5+8+8+8+10+10+10+10+10+10+10+10+10+10+10+10+10 = 174초
if [ "$CHECK_TYPE" = "BE" ] || [ "$CHECK_TYPE" = "ALL" ]; then
    SPRING_CONTAINER="spring-boot-${TARGET_ENV}${CONTAINER_SUFFIX}"
    check_service "Spring Boot" "$SPRING_CONTAINER" \
        "docker exec $SPRING_CONTAINER wget --quiet --tries=1 --spider http://localhost:8080/api/actuator/health" \
        20

    # 추가 정보 출력 (Spring Boot)
    if docker ps --format '{{.Names}}' | grep -q "^${SPRING_CONTAINER}$"; then
        # 상세 헬스 정보 (실패해도 계속 진행)
        SPRING_HEALTH=$(docker exec "$SPRING_CONTAINER" wget -qO- http://localhost:8080/api/actuator/health 2>/dev/null || echo "")
        if [ -n "$SPRING_HEALTH" ]; then
            echo "  Details: $SPRING_HEALTH"
        fi
    fi

    echo ""
fi

# 2. FastAPI 헬스체크 (최대 6회 재시도, Exponential Backoff 적용)
# 예상 최대 대기 시간: 5+5+5+8+8+10 = 41초
if [ "$CHECK_TYPE" = "BE" ] || [ "$CHECK_TYPE" = "ALL" ]; then
    FASTAPI_CONTAINER="fastapi-${TARGET_ENV}${CONTAINER_SUFFIX}"
    check_service "FastAPI" "$FASTAPI_CONTAINER" \
        "docker exec $FASTAPI_CONTAINER curl -sf http://localhost:8000/health" \
        6

    # 추가 정보 출력 (FastAPI)
    if docker ps --format '{{.Names}}' | grep -q "^${FASTAPI_CONTAINER}$"; then
        FASTAPI_HEALTH=$(docker exec "$FASTAPI_CONTAINER" curl -s http://localhost:8000/health 2>/dev/null || echo "")
        if [ -n "$FASTAPI_HEALTH" ]; then
            echo "  Details: $FASTAPI_HEALTH"
        fi
    fi

    echo ""
fi

# 3. React 헬스체크 (최대 2회 재시도, 약 10초)
if [ "$CHECK_TYPE" = "FE" ] || [ "$CHECK_TYPE" = "ALL" ]; then
    REACT_CONTAINER="react-${TARGET_ENV}${CONTAINER_SUFFIX}"
    check_service "React Frontend" "$REACT_CONTAINER" \
        "docker exec $REACT_CONTAINER sh -c 'curl -f http://localhost:${REACT_PORT} > /dev/null 2>&1 || wget --quiet --tries=1 --spider http://localhost:${REACT_PORT}'" \
        2

    # React는 정적 파일이므로 상세 정보 없음

    echo ""
fi

# 4. 추가 체크: 컨테이너 리소스 사용량
echo -e "${YELLOW}Container Resource Usage:${NC}"
echo ""

if [ "$CHECK_TYPE" = "BE" ] || [ "$CHECK_TYPE" = "ALL" ]; then
    SPRING_CONTAINER="spring-boot-${TARGET_ENV}${CONTAINER_SUFFIX}"
    if docker ps --format '{{.Names}}' | grep -q "^${SPRING_CONTAINER}$"; then
        echo "Spring Boot:"
        docker stats --no-stream --format "  CPU: {{.CPUPerc}}\tMemory: {{.MemUsage}}" "$SPRING_CONTAINER" 2>/dev/null || echo "  Unable to get stats"
    fi

    FASTAPI_CONTAINER="fastapi-${TARGET_ENV}${CONTAINER_SUFFIX}"
    if docker ps --format '{{.Names}}' | grep -q "^${FASTAPI_CONTAINER}$"; then
        echo "FastAPI:"
        docker stats --no-stream --format "  CPU: {{.CPUPerc}}\tMemory: {{.MemUsage}}" "$FASTAPI_CONTAINER" 2>/dev/null || echo "  Unable to get stats"
    fi
fi

if [ "$CHECK_TYPE" = "FE" ] || [ "$CHECK_TYPE" = "ALL" ]; then
    REACT_CONTAINER="react-${TARGET_ENV}${CONTAINER_SUFFIX}"
    if docker ps --format '{{.Names}}' | grep -q "^${REACT_CONTAINER}$"; then
        echo "React:"
        docker stats --no-stream --format "  CPU: {{.CPUPerc}}\tMemory: {{.MemUsage}}" "$REACT_CONTAINER" 2>/dev/null || echo "  Unable to get stats"
    fi
fi

echo ""

# 5. 로그 확인 (최근 에러 로그)
echo -e "${YELLOW}Recent Error Logs:${NC}"
echo ""

if [ "$CHECK_TYPE" = "BE" ] || [ "$CHECK_TYPE" = "ALL" ]; then
    SPRING_CONTAINER="spring-boot-${TARGET_ENV}${CONTAINER_SUFFIX}"
    if docker ps --format '{{.Names}}' | grep -q "^${SPRING_CONTAINER}$"; then
        SPRING_ERRORS=$(docker logs "$SPRING_CONTAINER" --tail 50 2>&1 | grep -i "error\|exception\|failed" | tail -3 || echo "")
        if [ -n "$SPRING_ERRORS" ]; then
            echo "Spring Boot errors (last 3):"
            echo "$SPRING_ERRORS"
            echo ""
        fi
    fi

    FASTAPI_CONTAINER="fastapi-${TARGET_ENV}${CONTAINER_SUFFIX}"
    if docker ps --format '{{.Names}}' | grep -q "^${FASTAPI_CONTAINER}$"; then
        FASTAPI_ERRORS=$(docker logs "$FASTAPI_CONTAINER" --tail 50 2>&1 | grep -i "error\|exception\|failed" | tail -3 || echo "")
        if [ -n "$FASTAPI_ERRORS" ]; then
            echo "FastAPI errors (last 3):"
            echo "$FASTAPI_ERRORS"
            echo ""
        fi
    fi
fi

# 최종 결과
echo -e "${YELLOW}========================================${NC}"
if [ $HEALTH_CHECK_FAILED -eq 0 ]; then
    echo -e "${GREEN}Health Check: PASSED${NC}"
    echo -e "${GREEN}All services in ${TARGET_ENV} environment are healthy${NC}"
    echo -e "${YELLOW}========================================${NC}"
    exit 0
else
    echo -e "${RED}Health Check: FAILED${NC}"
    echo -e "${RED}Some services in ${TARGET_ENV} environment are not healthy${NC}"
    echo -e "${YELLOW}========================================${NC}"
    exit 1
fi
