# Elasticsearch 9.2.0 with Nori Korean Analyzer
FROM docker.elastic.co/elasticsearch/elasticsearch:9.2.0

# 관리자로 전환하여 플러그인 설치
USER root

# Nori 한국어 분석기 플러그인 설치
RUN elasticsearch-plugin install --batch analysis-nori

# 사용자 권한 설정
USER elasticsearch

# 기본 포트
EXPOSE 9200 9300
