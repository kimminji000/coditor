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

# NGINX 시작
echo "### NGINX 시작..."
docker-compose -f $COMPOSE_FILE up -d nginx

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

# NGINX 재시작
echo "### NGINX 재시작..."
docker-compose -f $COMPOSE_FILE restart nginx

echo ""
echo "### 모든 인증서 발급 완료!"
echo "### 환경: $ENV"
echo "### 사용된 docker-compose 파일: $COMPOSE_FILE"
echo "### 처리된 도메인: ${DOMAINS[@]}"
echo "### 인증서 위치: $DATA_PATH/live/"