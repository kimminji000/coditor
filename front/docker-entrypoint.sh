#!/bin/sh
# Docker entrypoint for React dev container

set -e

echo "=== React Dev Container Starting ==="

# node_modules가 없으면 설치
if [ ! -d "/app/node_modules" ]; then
    echo "⚙ Installing node_modules (first time)..."
    npm ci --prefer-offline --no-audit
    cp /app/package-lock.json /app/node_modules/.package-lock.json.backup
    echo "✓ Dependencies installed"
# package-lock.json이 변경되었으면 재설치
elif [ -f "/app/node_modules/.package-lock.json.backup" ] && ! cmp -s "/app/package-lock.json" "/app/node_modules/.package-lock.json.backup"; then
    echo "⚙ package-lock.json changed, reinstalling dependencies..."
    npm ci --prefer-offline --no-audit
    cp /app/package-lock.json /app/node_modules/.package-lock.json.backup
    echo "✓ Dependencies updated"
# package-lock.json 백업이 없으면 생성
elif [ ! -f "/app/node_modules/.package-lock.json.backup" ]; then
    echo "⚙ Creating package-lock.json backup..."
    cp /app/package-lock.json /app/node_modules/.package-lock.json.backup
    echo "✓ Backup created"
else
    echo "✓ Dependencies up to date"
fi

# Vite 캐시 정리 (개발 환경에서 코드 변경사항 즉시 반영)
if [ -d "/app/node_modules/.vite" ]; then
    echo "🧹 Cleaning Vite cache..."
    rm -rf /app/node_modules/.vite
    echo "✓ Vite cache cleaned"
fi

echo "=== Starting Vite Dev Server ==="

# 원래 CMD 실행
exec "$@"
