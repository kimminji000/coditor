# Elasticsearch 8.6.2 with Korean Jaso Analyzer Plugin
FROM docker.elastic.co/elasticsearch/elasticsearch:8.6.2

# Korean Jaso Analyzer Plugin 설치
# https://github.com/netcrazy/elasticsearch-jaso-analyzer
RUN elasticsearch-plugin install --batch https://github.com/netcrazy/elasticsearch-jaso-analyzer/releases/download/v8.6.2/jaso-analyzer-plugin-8.6.2-plugin.zip

# 사용자 권한 설정
USER elasticsearch

# 기본 포트
EXPOSE 9200 9300
