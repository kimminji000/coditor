#!/bin/bash

# SSL 인증서 자동 갱신 스크립트
# 매일 실행되며, 만료 30일 전부터 갱신 시도

set -e

cd /home/ubuntu/S13P31E102/infra

echo "[$(date)] Starting SSL certificate renewal check..."

# Certbot을 사용하여 인증서 갱신 (만료 30일 전부터 자동 갱신)
docker-compose -f docker-compose.prod.yml --env-file .env.prod run --rm --entrypoint "\
    certbot renew \
    --webroot -w /var/www/certbot \
    --quiet \
    --deploy-hook 'docker exec nginx-prod nginx -s reload'" certbot

if [ $? -eq 0 ]; then
    echo "[$(date)] SSL certificate renewal check completed successfully"
else
    echo "[$(date)] SSL certificate renewal check failed"
    exit 1
fi
