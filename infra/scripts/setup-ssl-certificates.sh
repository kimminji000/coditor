#!/bin/bash

################################################################################
# SSL 인증서 자동화 스크립트
# 설명: n8n, Redis Insight 등 서브도메인을 위한 Let's Encrypt SSL 인증서 발급
# 사용법: ./setup-ssl-certificates.sh
################################################################################

set -e  # 에러 발생 시 스크립트 중단

# 색상 코드
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 로그 함수
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 프로젝트 루트 디렉토리로 이동
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRA_DIR="$(dirname "$SCRIPT_DIR")"
cd "$INFRA_DIR"

log_info "현재 디렉토리: $(pwd)"

# docker-compose 파일 확인
if [ ! -f "docker-compose.dev.yml" ]; then
    log_error "docker-compose.dev.yml 파일을 찾을 수 없습니다."
    exit 1
fi

# 이메일 주소 입력 (인증서 갱신 알림용)
read -p "Let's Encrypt 알림을 받을 이메일 주소를 입력하세요: " EMAIL

if [ -z "$EMAIL" ]; then
    log_error "이메일 주소는 필수입니다."
    exit 1
fi

# 발급할 도메인 목록
DOMAINS=(
    "n8n.ssarchive.site"
    "redis.ssarchive.site"
)

log_info "발급할 도메인 목록:"
for domain in "${DOMAINS[@]}"; do
    echo "  - $domain"
done

# 확인 요청
read -p "위 도메인들에 대한 SSL 인증서를 발급하시겠습니까? (y/n): " CONFIRM
if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
    log_warning "사용자가 취소했습니다."
    exit 0
fi

# nginx와 certbot 컨테이너 확인
log_info "Docker 컨테이너 상태 확인 중..."
if ! docker ps | grep -q nginx-dev; then
    log_error "nginx-dev 컨테이너가 실행 중이지 않습니다."
    exit 1
fi

if ! docker ps | grep -q certbot-dev; then
    log_warning "certbot-dev 컨테이너가 실행 중이지 않습니다. 시작합니다..."
    docker compose -f docker-compose.dev.yml up -d certbot
    sleep 3
fi

log_success "컨테이너 상태 확인 완료"

# nginx 설정 테스트
log_info "nginx 설정 테스트 중..."
if ! docker exec nginx-dev nginx -t 2>&1 | grep -q "successful"; then
    log_error "nginx 설정이 올바르지 않습니다. 먼저 설정을 확인하세요."
    exit 1
fi
log_success "nginx 설정 검증 완료"

# 각 도메인에 대한 SSL 인증서 발급
for domain in "${DOMAINS[@]}"; do
    log_info "도메인 '$domain'에 대한 SSL 인증서 발급 시작..."

    # 이미 인증서가 존재하는지 확인
    if docker exec nginx-dev ls -la /etc/letsencrypt/live/$domain/fullchain.pem 2>/dev/null; then
        log_warning "도메인 '$domain'의 인증서가 이미 존재합니다."
        read -p "기존 인증서를 갱신하시겠습니까? (y/n): " RENEW
        if [[ ! "$RENEW" =~ ^[Yy]$ ]]; then
            log_info "도메인 '$domain' 건너뜀"
            continue
        fi
        CERTBOT_CMD="renew --cert-name $domain"
    else
        CERTBOT_CMD="certonly --webroot --webroot-path=/var/www/certbot --email $EMAIL --agree-tos --no-eff-email -d $domain"
    fi

    # 인증서 발급
    log_info "Let's Encrypt에서 인증서 발급 중..."
    if docker compose -f docker-compose.dev.yml exec certbot certbot $CERTBOT_CMD; then
        log_success "도메인 '$domain'의 인증서 발급 완료!"
    else
        log_error "도메인 '$domain'의 인증서 발급 실패"
        log_error "다음을 확인하세요:"
        log_error "  1. DNS 설정이 올바른지 확인 (A 레코드가 서버 IP를 가리키는지)"
        log_error "  2. 방화벽에서 80, 443 포트가 열려있는지 확인"
        log_error "  3. nginx가 정상적으로 실행 중인지 확인"
        continue
    fi
done

# nginx reload
log_info "nginx 설정 다시 로드 중..."
if docker exec nginx-dev nginx -s reload; then
    log_success "nginx 다시 로드 완료"
else
    log_error "nginx 다시 로드 실패"
    exit 1
fi

# 인증서 정보 출력
echo ""
log_success "=========================================="
log_success "SSL 인증서 설정 완료!"
log_success "=========================================="
echo ""
log_info "발급된 인증서:"
for domain in "${DOMAINS[@]}"; do
    if docker exec nginx-dev ls -la /etc/letsencrypt/live/$domain/fullchain.pem 2>/dev/null; then
        EXPIRY=$(docker exec nginx-dev openssl x509 -enddate -noout -in /etc/letsencrypt/live/$domain/fullchain.pem | cut -d= -f2)
        echo "  ✓ $domain (만료일: $EXPIRY)"
    else
        echo "  ✗ $domain (발급 실패)"
    fi
done
echo ""

# 접속 정보
log_info "접속 URL:"
echo "  • n8n:         https://n8n.ssarchive.site/"
echo "  • Redis Insight: https://redis.ssarchive.site/"
echo ""

log_info "인증서 자동 갱신:"
echo "  Let's Encrypt 인증서는 90일 후 만료됩니다."
echo "  certbot 컨테이너가 자동으로 갱신을 시도합니다."
echo "  수동 갱신 명령어: docker compose -f docker-compose.dev.yml exec certbot certbot renew"
echo ""

log_success "완료!"
