#!/bin/bash

# ========================================
# Nginx 설정 초기화 스크립트
# 사용법: ./init-nginx-config.sh [dev|prod]
# ========================================

set -e

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 인자 검증
if [ $# -ne 1 ]; then
    echo -e "${RED}사용법: $0 [dev|prod]${NC}"
    echo -e "예시: $0 dev"
    exit 1
fi

ENVIRONMENT=$1

# 유효성 검증
if [[ "$ENVIRONMENT" != "dev" && "$ENVIRONMENT" != "prod" ]]; then
    echo -e "${RED}오류: 인자는 'dev' 또는 'prod'이어야 합니다.${NC}"
    exit 1
fi

# 설정 파일 경로
NGINX_CONF_DIR="/home/ubuntu/S13P31E102/infra/nginx/conf.d"
DEFAULT_CONF="${NGINX_CONF_DIR}/default.conf"
ENV_CONF="${NGINX_CONF_DIR}/${ENVIRONMENT}.conf"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Nginx 설정 초기화${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "${YELLOW}환경: ${ENVIRONMENT}${NC}"

# 기존 default.conf 백업
if [ -f "$DEFAULT_CONF" ]; then
    BACKUP_FILE="${DEFAULT_CONF}.backup.$(date +%Y%m%d_%H%M%S)"
    echo -e "\n${GREEN}1. 기존 default.conf 백업 중...${NC}"
    mv "$DEFAULT_CONF" "$BACKUP_FILE"
    echo -e "   백업 파일: $BACKUP_FILE"
else
    echo -e "\n${YELLOW}1. default.conf 파일이 없습니다. 백업을 건너뜁니다.${NC}"
fi

# 환경별 설정 파일 확인
if [ ! -f "$ENV_CONF" ]; then
    echo -e "${RED}오류: ${ENV_CONF} 파일이 존재하지 않습니다.${NC}"
    exit 1
fi

# 심볼릭 링크 생성
echo -e "\n${GREEN}2. ${ENVIRONMENT} 환경 설정을 default.conf로 링크 중...${NC}"
ln -sf "${ENVIRONMENT}.conf" "$DEFAULT_CONF"
echo -e "   ${DEFAULT_CONF} -> ${ENVIRONMENT}.conf"

# 링크 확인
echo -e "\n${GREEN}3. 설정 확인 중...${NC}"
if [ -L "$DEFAULT_CONF" ]; then
    LINK_TARGET=$(readlink "$DEFAULT_CONF")
    echo -e "   ${GREEN}✓ 심볼릭 링크 생성 성공${NC}"
    echo -e "   현재 설정: default.conf -> ${LINK_TARGET}"
else
    echo -e "   ${RED}✗ 심볼릭 링크 생성 실패${NC}"
    exit 1
fi

# Docker Compose 파일 환경변수 업데이트 안내
echo -e "\n${YELLOW}4. Docker Compose 실행 안내:${NC}"
if [ "$ENVIRONMENT" = "dev" ]; then
    echo -e "   ${BLUE}개발 환경 실행:${NC}"
    echo -e "   cd /home/ubuntu/S13P31E102/infra"
    echo -e "   docker-compose -f docker-compose.dev.yml up -d nginx-dev"
else
    echo -e "   ${BLUE}운영 환경 실행:${NC}"
    echo -e "   cd /home/ubuntu/S13P31E102/infra"
    echo -e "   docker-compose -f docker-compose.prod.yml up -d nginx-prod"
fi

echo -e "\n${YELLOW}5. Blue/Green 전환 방법:${NC}"
echo -e "   ./switch-blue-green.sh [blue|green] ${ENVIRONMENT}"
echo -e "   예시: ./switch-blue-green.sh green ${ENVIRONMENT}"

echo -e "\n${BLUE}========================================${NC}"
echo -e "${GREEN}✓ Nginx 설정 초기화 완료!${NC}"
echo -e "${BLUE}========================================${NC}"