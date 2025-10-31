#!/bin/sh
# Docker entrypoint for React dev container

set -e

echo "=== React Dev Container Starting ==="

# node_modules가 비어있거나 react-icons가 없으면 설치
if [ ! -d "/app/node_modules/react-icons" ]; then
    echo "⚙ Installing node_modules..."
    npm ci --prefer-offline --no-audit
    echo "✓ Dependencies installed"
else
    echo "✓ node_modules found"
fi

echo "=== Starting Vite Dev Server ==="

# 원래 CMD 실행
exec "$@"
