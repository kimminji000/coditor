#!/bin/bash

# Let's Encrypt 인증서 초기화 스크립트 (Dev/Prod 분기 지원)
# 사용법: ./init-letsencrypt.sh <dev|prod> <dev_도메인> <prod_도메인> <이메일> [staging]

set -e

ENV=$1
DEV_DOMAIN=$2
PROD_DOMAIN=$3
EMAIL=$4
STAGING=${5:-0}  # 0=production, 1=staging

# 파라미터 검증
if [ "$ENV" != "dev" ] && [ "$ENV" != "prod" ]; then
    echo "사용법: $0 <dev|prod> <dev_도메인> <prod_도메인> <이메일> [staging]"
    echo "예시: $0 prod dev.example.com prod.example.com admin@example.com"
    echo "예시: $0 dev dev.example.com prod.example.com admin@example.com"
    exit 1
fi

if [ -z "$DEV_DOMAIN" ] || [ -z "$PROD_DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo "사용법: $0 <dev|prod> <dev_도메인> <prod_도메인> <이메일> [staging]"
    echo "예시: $0 prod dev.example.com prod.example.com admin@example.com"
    exit 1
fi

# 환경에 따라 docker-compose 파일 및 도메인 설정
if [ "$ENV" = "dev" ]; then
    COMPOSE_FILE="docker-compose.dev.yml"
    DOMAINS=($DEV_DOMAIN)
    echo "### 개발(dev) 환경으로 설정합니다."
    echo "### 처리할 도메인: $DEV_DOMAIN"
else
    COMPOSE_FILE="docker-compose.prod.yml"
    DOMAINS=($DEV_DOMAIN $PROD_DOMAIN)
    echo "### 운영(prod) 환경으로 설정합니다."
    echo "### 처리할 도메인: $DEV_DOMAIN, $PROD_DOMAIN"
fi

DATA_PATH="./nginx/certs"
RSA_KEY_SIZE=4096

# 각 도메인에 대해 기존 데이터 확인
for DOMAIN in "${DOMAINS[@]}"; do
    if [ -d "$DATA_PATH/live/$DOMAIN" ]; then
        read -p "[$DOMAIN] 기존 인증서가 존재합니다. 삭제하고 재발급하시겠습니까? (y/N) " decision
        if [ "$decision" != "Y" ] && [ "$decision" != "y" ]; then
            echo "[$DOMAIN] 인증서 발급을 건너뜁니다."
            continue
        fi
        sudo rm -rf "$DATA_PATH/live/$DOMAIN"
        sudo rm -rf "$DATA_PATH/archive/$DOMAIN"
        sudo rm -rf "$DATA_PATH/renewal/$DOMAIN.conf"
    fi
done

# Certbot 디렉토리 생성
echo "### Certbot 디렉토리 생성..."
sudo mkdir -p "$DATA_PATH/www"
for DOMAIN in "${DOMAINS[@]}"; do
    sudo mkdir -p "$DATA_PATH/live/$DOMAIN"
done

# 각 도메인에 대해 더미 인증서 생성
echo "### 더미 인증서 생성 (NGINX 초기 구동용)..."
for DOMAIN in "${DOMAINS[@]}"; do
    echo "### [$DOMAIN] 더미 인증서 생성..."
    sudo openssl req -x509 -nodes -newkey rsa:2048 -days 1 \
        -keyout "$DATA_PATH/live/$DOMAIN/privkey.pem" \
        -out "$DATA_PATH/live/$DOMAIN/fullchain.pem" \
        -subj "/CN=$DOMAIN"
done

# NGINX 시작 (이미 실행 중이면 스킵)
echo "### NGINX 상태 확인 및 시작..."
NGINX_RUNNING=$(docker-compose -f $COMPOSE_FILE ps -q nginx 2>/dev/null)
if [ -n "$NGINX_RUNNING" ]; then
    echo "### NGINX가 이미 실행 중입니다. 중지합니다..."
    docker-compose -f $COMPOSE_FILE stop nginx
fi

# 인증서 발급 전용 설정 파일로 임시 교체
echo "### 인증서 발급 전용 설정으로 전환..."
# 주의: certbot-only.conf.template은 제거되었으므로
# 인증서 발급 시에는 default.conf.template이 ACME challenge를 지원하도록 설정되어 있어야 함
if [ -f "./nginx/templates/default.conf.template" ]; then
    echo "### default.conf.template을 사용하여 인증서 발급을 진행합니다."
fi

echo "### NGINX를 시작합니다..."
docker-compose -f $COMPOSE_FILE up -d nginx --no-deps

# NGINX가 시작될 때까지 대기
echo "### NGINX 시작 대기..."
sleep 10

# NGINX 상태 확인
if ! docker exec $(docker-compose -f $COMPOSE_FILE ps -q nginx) nginx -t > /dev/null 2>&1; then
    echo "### NGINX 설정 오류! 로그를 확인하세요."
    docker logs $(docker-compose -f $COMPOSE_FILE ps -q nginx) --tail 20
    exit 1
fi

# 더미 인증서 삭제
echo "### 더미 인증서 삭제..."
for DOMAIN in "${DOMAINS[@]}"; do
    sudo rm -rf "$DATA_PATH/live/$DOMAIN"
done

# Staging 옵션 설정
STAGING_ARG=""
if [ $STAGING != "0" ]; then
    STAGING_ARG="--staging"
    echo "### Staging 모드로 발급합니다 (테스트용)"
fi

# 기존 certbot 컨테이너 정리
echo "### 기존 certbot 컨테이너 정리..."
docker-compose -f $COMPOSE_FILE rm -f certbot 2>/dev/null || true

# 각 도메인에 대해 Let's Encrypt 인증서 발급
echo "### Let's Encrypt 인증서 발급 요청..."
for DOMAIN in "${DOMAINS[@]}"; do
    echo "### [$DOMAIN] 인증서 발급 중..."
    docker-compose -f $COMPOSE_FILE run --rm --entrypoint "\
        certbot certonly --webroot -w /var/www/certbot \
        $STAGING_ARG \
        -d $DOMAIN \
        --email $EMAIL \
        --rsa-key-size $RSA_KEY_SIZE \
        --agree-tos \
        --non-interactive \
        --force-renewal" certbot

    if [ $? -eq 0 ]; then
        echo "### [$DOMAIN] 인증서 발급 완료!"
    else
        echo "### [$DOMAIN] 인증서 발급 실패!"
    fi
done

# 원래 설정 파일 복원
echo "### 원래 설정 파일 복원..."
# certbot-only.conf.template은 더 이상 사용하지 않으므로 복원하지 않음
if [ -f "./nginx/templates/default.conf.template.bak" ]; then
    sudo mv ./nginx/templates/default.conf.template.bak ./nginx/templates/default.conf.template
fi

# 컨테이너 정리 (루트에서 docker-compose로 관리할 수 있도록)
echo "### 인증서 발급용 컨테이너 정리..."
docker-compose -f $COMPOSE_FILE down

echo ""
echo "### 모든 인증서 발급 완료!"
echo "### 환경: $ENV"
echo "### 사용된 docker-compose 파일: $COMPOSE_FILE"
echo "### 처리된 도메인: ${DOMAINS[@]}"
echo "### 인증서 위치: $DATA_PATH/live/"
echo ""
echo "### 이제 루트 디렉토리에서 전체 스택을 시작하세요:"
echo "### docker-compose -f $COMPOSE_FILE up -d"