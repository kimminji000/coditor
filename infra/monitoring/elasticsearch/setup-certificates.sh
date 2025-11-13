#!/bin/bash
# Elasticsearch TLS 인증서 생성 스크립트

set -e

CERT_DIR="/usr/share/elasticsearch/config/certificates"
mkdir -p $CERT_DIR

echo "Elasticsearch TLS 인증서 생성을 시작합니다..."

# CA 인증서 생성
if [ ! -f "$CERT_DIR/ca/ca.crt" ]; then
    echo "CA 인증서 생성 중..."
    elasticsearch-certutil ca --silent --pem --out $CERT_DIR/ca.zip
    unzip -o $CERT_DIR/ca.zip -d $CERT_DIR
    rm $CERT_DIR/ca.zip
fi

# Elasticsearch 노드 인증서 생성 (instance 디렉토리 사용)
if [ ! -f "$CERT_DIR/instance/instance.crt" ]; then
    echo "Elasticsearch 노드 인증서 생성 중..."
    elasticsearch-certutil cert \
        --silent \
        --pem \
        --name instance \
        --ca-cert $CERT_DIR/ca/ca.crt \
        --ca-key $CERT_DIR/ca/ca.key \
        --dns elasticsearch \
        --dns elasticsearch-prod \
        --dns elasticsearch-dev \
        --dns localhost \
        --ip 127.0.0.1 \
        --out $CERT_DIR/instance.zip
    unzip -o $CERT_DIR/instance.zip -d $CERT_DIR
    rm $CERT_DIR/instance.zip
fi

# Kibana 클라이언트 인증서 생성
if [ ! -f "$CERT_DIR/kibana/kibana.crt" ]; then
    echo "Kibana 인증서 생성 중..."
    elasticsearch-certutil cert \
        --silent \
        --pem \
        --name kibana \
        --ca-cert $CERT_DIR/ca/ca.crt \
        --ca-key $CERT_DIR/ca/ca.key \
        --dns kibana \
        --dns kibana-prod \
        --dns kibana-dev \
        --dns localhost \
        --ip 127.0.0.1 \
        --out $CERT_DIR/kibana.zip
    unzip -o $CERT_DIR/kibana.zip -d $CERT_DIR
    rm $CERT_DIR/kibana.zip
fi

# Logstash 클라이언트 인증서 생성
if [ ! -f "$CERT_DIR/logstash/logstash.crt" ]; then
    echo "Logstash 인증서 생성 중..."
    elasticsearch-certutil cert \
        --silent \
        --pem \
        --name logstash \
        --ca-cert $CERT_DIR/ca/ca.crt \
        --ca-key $CERT_DIR/ca/ca.key \
        --dns logstash \
        --dns logstash-prod \
        --dns logstash-dev \
        --dns localhost \
        --ip 127.0.0.1 \
        --out $CERT_DIR/logstash.zip
    unzip -o $CERT_DIR/logstash.zip -d $CERT_DIR
    rm $CERT_DIR/logstash.zip
fi

# 권한 설정
chmod 644 $CERT_DIR/ca/ca.crt
chmod 600 $CERT_DIR/ca/ca.key
find $CERT_DIR -name "*.crt" -exec chmod 644 {} \;
find $CERT_DIR -name "*.key" -exec chmod 600 {} \;

echo "✅ TLS 인증서 생성 완료!"
echo "인증서 위치: $CERT_DIR"
