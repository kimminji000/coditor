FROM nginx:alpine

# Certbot 설치
RUN apk add --no-cache certbot certbot-nginx

# 설정 파일 복사
COPY conf.d/ /etc/nginx/conf.d/
# COPY templates/ /etc/nginx/templates/  # 템플릿 사용 안함

# 스크립트 복사
COPY scripts/ /scripts/
RUN chmod +x /scripts/*.sh

# Entrypoint wrapper 생성
RUN echo '#!/bin/sh' > /docker-entrypoint-wrapper.sh && \
    echo '# Remove dev.conf and default.conf in production environment' >> /docker-entrypoint-wrapper.sh && \
    echo 'if [ "$ENVIRONMENT" = "production" ]; then' >> /docker-entrypoint-wrapper.sh && \
    echo '  rm -f /etc/nginx/conf.d/dev.conf' >> /docker-entrypoint-wrapper.sh && \
    echo '  rm -f /etc/nginx/conf.d/default.conf' >> /docker-entrypoint-wrapper.sh && \
    echo '  echo "Removed dev.conf and default.conf in production mode"' >> /docker-entrypoint-wrapper.sh && \
    echo 'fi' >> /docker-entrypoint-wrapper.sh && \
    echo 'exec /docker-entrypoint.sh "$@"' >> /docker-entrypoint-wrapper.sh && \
    chmod +x /docker-entrypoint-wrapper.sh

# 헬스체크 추가
HEALTHCHECK --interval=30s --timeout=3s \
    CMD wget --quiet --tries=1 --spider http://localhost/health || exit 1

EXPOSE 80 443

ENTRYPOINT ["/docker-entrypoint-wrapper.sh"]
CMD ["nginx", "-g", "daemon off;"]
