#!/bin/bash

# ========================================
# Blue-Green 배포 전환 스크립트
# 사용법: ./switch-blue-green.sh [blue|green] [dev|prod]
# ========================================

set -e

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 인자 검증
if [ $# -ne 2 ]; then
    echo -e "${RED}사용법: $0 [blue|green] [dev|prod]${NC}"
    echo -e "예시: $0 green dev"
    exit 1
fi

TARGET_ENV=$1
DEPLOYMENT_ENV=$2

# 유효성 검증
if [[ "$TARGET_ENV" != "blue" && "$TARGET_ENV" != "green" ]]; then
    echo -e "${RED}오류: 첫 번째 인자는 'blue' 또는 'green'이어야 합니다.${NC}"
    exit 1
fi

if [[ "$DEPLOYMENT_ENV" != "dev" && "$DEPLOYMENT_ENV" != "prod" ]]; then
    echo -e "${RED}오류: 두 번째 인자는 'dev' 또는 'prod'이어야 합니다.${NC}"
    exit 1
fi

# 설정 파일 경로
NGINX_CONF_DIR="/home/ubuntu/S13P31E102/infra/nginx/conf.d"
CONFIG_FILE="${NGINX_CONF_DIR}/${DEPLOYMENT_ENV}.conf"
BACKUP_FILE="${CONFIG_FILE}.backup.$(date +%Y%m%d_%H%M%S)"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Blue-Green 배포 전환 시작${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "${YELLOW}대상 환경: ${TARGET_ENV}${NC}"
echo -e "${YELLOW}배포 환경: ${DEPLOYMENT_ENV}${NC}"

# 백업 생성
echo -e "\n${GREEN}1. 현재 설정 백업 중...${NC}"
cp "$CONFIG_FILE" "$BACKUP_FILE"
echo -e "   백업 파일: $BACKUP_FILE"

# 컨테이너 suffix 설정
if [ "$DEPLOYMENT_ENV" = "dev" ]; then
    CONTAINER_SUFFIX="-dev"
    FRONTEND_PORT="5173"
else
    CONTAINER_SUFFIX=""
    FRONTEND_PORT="80"
fi

# Active upstream 업데이트
echo -e "\n${GREEN}2. Nginx 설정 업데이트 중...${NC}"

# backend-api-active upstream 업데이트
sed -i "/upstream backend-api-active-${DEPLOYMENT_ENV}/,/^}/ {
    s/server spring-boot-[^:]*:/server spring-boot-${TARGET_ENV}${CONTAINER_SUFFIX}:/
}" "$CONFIG_FILE"

# ai-api-active upstream 업데이트
sed -i "/upstream ai-api-active-${DEPLOYMENT_ENV}/,/^}/ {
    s/server fastapi-[^:]*:/server fastapi-${TARGET_ENV}${CONTAINER_SUFFIX}:/
}" "$CONFIG_FILE"

# frontend-active upstream 업데이트
sed -i "/upstream frontend-active-${DEPLOYMENT_ENV}/,/^}/ {
    s/server react-[^:]*:/server react-${TARGET_ENV}${CONTAINER_SUFFIX}:/
}" "$CONFIG_FILE"

echo -e "   upstream 설정이 ${TARGET_ENV}로 업데이트되었습니다."

# 설정 검증
echo -e "\n${GREEN}3. Nginx 설정 검증 중...${NC}"
docker exec nginx-${DEPLOYMENT_ENV} nginx -t

if [ $? -eq 0 ]; then
    echo -e "   ${GREEN}✓ 설정 검증 성공${NC}"
else
    echo -e "   ${RED}✗ 설정 검증 실패. 백업에서 복원합니다...${NC}"
    cp "$BACKUP_FILE" "$CONFIG_FILE"
    exit 1
fi

# Nginx 리로드
echo -e "\n${GREEN}4. Nginx 리로드 중...${NC}"
docker exec nginx-${DEPLOYMENT_ENV} nginx -s reload

if [ $? -eq 0 ]; then
    echo -e "   ${GREEN}✓ Nginx 리로드 성공${NC}"
else
    echo -e "   ${RED}✗ Nginx 리로드 실패${NC}"
    exit 1
fi

# 헬스체크
echo -e "\n${GREEN}5. 헬스체크 수행 중...${NC}"

# 도메인 설정
if [ "$DEPLOYMENT_ENV" = "dev" ]; then
    DOMAIN="dev.ssarchive.site"
else
    DOMAIN="ssarchive.site"
fi

# API 헬스체크
echo -e "   Spring Boot API 확인..."
BACKEND_HEALTH=$(curl -s -o /dev/null -w "%{http_code}" https://${DOMAIN}/api/actuator/health 2>/dev/null || echo "000")
if [[ "$BACKEND_HEALTH" == "200" ]]; then
    echo -e "   ${GREEN}✓ Spring Boot API 정상${NC}"
else
    echo -e "   ${YELLOW}⚠ Spring Boot API 응답 코드: ${BACKEND_HEALTH}${NC}"
fi

# AI API 헬스체크
echo -e "   FastAPI AI 확인..."
AI_HEALTH=$(curl -s -o /dev/null -w "%{http_code}" https://${DOMAIN}/api/ai/health 2>/dev/null || echo "000")
if [[ "$AI_HEALTH" == "200" ]]; then
    echo -e "   ${GREEN}✓ FastAPI AI 정상${NC}"
else
    echo -e "   ${YELLOW}⚠ FastAPI AI 응답 코드: ${AI_HEALTH}${NC}"
fi

# Frontend 헬스체크
echo -e "   React Frontend 확인..."
FRONTEND_HEALTH=$(curl -s -o /dev/null -w "%{http_code}" https://${DOMAIN}/ 2>/dev/null || echo "000")
if [[ "$FRONTEND_HEALTH" == "200" ]]; then
    echo -e "   ${GREEN}✓ React Frontend 정상${NC}"
else
    echo -e "   ${YELLOW}⚠ React Frontend 응답 코드: ${FRONTEND_HEALTH}${NC}"
fi

# 현재 활성 컨테이너 표시
echo -e "\n${GREEN}6. 현재 활성 컨테이너:${NC}"
echo -e "   - spring-boot-${TARGET_ENV}${CONTAINER_SUFFIX}"
echo -e "   - fastapi-${TARGET_ENV}${CONTAINER_SUFFIX}"
echo -e "   - react-${TARGET_ENV}${CONTAINER_SUFFIX}"

echo -e "\n${BLUE}========================================${NC}"
echo -e "${GREEN}✓ Blue-Green 전환 완료!${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "${YELLOW}현재 활성 환경: ${TARGET_ENV} (${DEPLOYMENT_ENV})${NC}"
echo -e "\n${YELLOW}롤백이 필요한 경우:${NC}"
echo -e "cp $BACKUP_FILE $CONFIG_FILE"
echo -e "docker exec nginx-${DEPLOYMENT_ENV} nginx -s reload"