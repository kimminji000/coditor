#!/bin/bash
# Debug script for health check failures
# Usage: ./debug-health-check.sh [blue|green] [dev|prod]

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

TARGET_ENV=${1:-blue}
DEPLOY_ENV=${2:-dev}

# Container name suffix
# Prod: no suffix (e.g. spring-boot-blue)
# Dev: -dev suffix (e.g. spring-boot-blue-dev)
if [ "$DEPLOY_ENV" = "prod" ]; then
    CONTAINER_SUFFIX=""
else
    CONTAINER_SUFFIX="-dev"
fi

SPRING_CONTAINER="spring-boot-${TARGET_ENV}${CONTAINER_SUFFIX}"
FASTAPI_CONTAINER="fastapi-${TARGET_ENV}${CONTAINER_SUFFIX}"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Health Check Debugging for ${TARGET_ENV} (${DEPLOY_ENV})${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# 1. Check if container is running
echo -e "${YELLOW}[1] Container Status${NC}"
echo "Spring Boot Container: $SPRING_CONTAINER"
if docker ps --format '{{.Names}}' | grep -q "^${SPRING_CONTAINER}$"; then
    CONTAINER_STATUS=$(docker ps --filter "name=${SPRING_CONTAINER}" --format "Status: {{.Status}}")
    echo -e "${GREEN}✓ Container is running${NC}"
    echo "  $CONTAINER_STATUS"
else
    echo -e "${RED}✗ Container is not running${NC}"
    echo "Checking if it exited..."
    docker ps -a --filter "name=${SPRING_CONTAINER}" --format "{{.Names}}\t{{.Status}}"
    exit 1
fi
echo ""

# 2. Check container resource usage
echo -e "${YELLOW}[2] Resource Usage${NC}"
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}" "${SPRING_CONTAINER}"
echo ""

# 3. Check container logs for errors
echo -e "${YELLOW}[3] Recent Logs (Last 50 lines)${NC}"
docker logs "${SPRING_CONTAINER}" --tail 50 2>&1
echo ""

# 4. Check for specific error patterns
echo -e "${YELLOW}[4] Error Analysis${NC}"
echo "Checking for common errors..."

ERRORS=$(docker logs "${SPRING_CONTAINER}" 2>&1 | tail -100)

if echo "$ERRORS" | grep -i "connection refused\|cannot connect" > /dev/null; then
    echo -e "${RED}  ✗ Database connection errors detected${NC}"
    docker logs "${SPRING_CONTAINER}" 2>&1 | grep -i "connection refused\|cannot connect" | tail -5
fi

if echo "$ERRORS" | grep -i "port.*already in use" > /dev/null; then
    echo -e "${RED}  ✗ Port conflict detected${NC}"
    docker logs "${SPRING_CONTAINER}" 2>&1 | grep -i "port.*already in use" | tail -5
fi

if echo "$ERRORS" | grep -i "outofmemoryerror\|java.lang.OutOfMemoryError" > /dev/null; then
    echo -e "${RED}  ✗ Out of memory errors detected${NC}"
fi

if echo "$ERRORS" | grep -i "exception\|error" > /dev/null; then
    echo -e "${YELLOW}  ⚠ General errors/exceptions found:${NC}"
    docker logs "${SPRING_CONTAINER}" 2>&1 | grep -i "exception\|error" | tail -10
else
    echo -e "${GREEN}  ✓ No obvious errors detected${NC}"
fi
echo ""

# 5. Test health endpoint from inside container
echo -e "${YELLOW}[5] Testing Health Endpoint (from inside container)${NC}"
echo "Testing: http://localhost:8080/api/actuator/health"

if docker exec "${SPRING_CONTAINER}" wget --quiet --tries=1 --spider http://localhost:8080/api/actuator/health 2>&1; then
    echo -e "${GREEN}  ✓ Health endpoint is reachable${NC}"

    # Get health details
    HEALTH_RESPONSE=$(docker exec "${SPRING_CONTAINER}" wget -qO- http://localhost:8080/api/actuator/health 2>/dev/null || echo "Failed to get response")
    echo "  Response: $HEALTH_RESPONSE"
else
    echo -e "${RED}  ✗ Health endpoint is NOT reachable${NC}"

    # Try to see if Spring Boot is listening on port 8080
    echo ""
    echo "Checking if Spring Boot is listening on port 8080..."
    if docker exec "${SPRING_CONTAINER}" sh -c "command -v netstat" > /dev/null 2>&1; then
        docker exec "${SPRING_CONTAINER}" netstat -tlnp | grep 8080 || echo "Port 8080 is not listening"
    else
        echo "netstat not available in container"
    fi
fi
echo ""

# 6. Check environment variables
echo -e "${YELLOW}[6] Environment Variables (non-sensitive)${NC}"
docker exec "${SPRING_CONTAINER}" env | grep -E "SPRING_PROFILES|SERVER_PORT|SPRING_DATASOURCE_URL" || echo "No relevant env vars found"
echo ""

# 7. Check network connectivity
echo -e "${YELLOW}[7] Network Connectivity${NC}"

# Check MySQL connectivity
MYSQL_CONTAINER="mysql-${DEPLOY_ENV}"
echo "Testing connection to MySQL ($MYSQL_CONTAINER)..."
if docker exec "${SPRING_CONTAINER}" sh -c "command -v nc" > /dev/null 2>&1; then
    if docker exec "${SPRING_CONTAINER}" nc -zv "${MYSQL_CONTAINER}" 3306 2>&1 | grep -q "succeeded\|open"; then
        echo -e "${GREEN}  ✓ MySQL is reachable${NC}"
    else
        echo -e "${RED}  ✗ Cannot connect to MySQL${NC}"
    fi
else
    echo "  nc (netcat) not available, trying ping..."
    if docker exec "${SPRING_CONTAINER}" ping -c 1 "${MYSQL_CONTAINER}" > /dev/null 2>&1; then
        echo -e "${GREEN}  ✓ MySQL container is reachable${NC}"
    else
        echo -e "${RED}  ✗ Cannot reach MySQL container${NC}"
    fi
fi

# Check Redis connectivity
REDIS_CONTAINER="redis-${DEPLOY_ENV}"
echo "Testing connection to Redis ($REDIS_CONTAINER)..."
if docker exec "${SPRING_CONTAINER}" sh -c "command -v nc" > /dev/null 2>&1; then
    if docker exec "${SPRING_CONTAINER}" nc -zv "${REDIS_CONTAINER}" 6379 2>&1 | grep -q "succeeded\|open"; then
        echo -e "${GREEN}  ✓ Redis is reachable${NC}"
    else
        echo -e "${RED}  ✗ Cannot connect to Redis${NC}"
    fi
fi
echo ""

# 8. Check Java process
echo -e "${YELLOW}[8] Java Process Status${NC}"
if docker exec "${SPRING_CONTAINER}" ps aux | grep -i java | grep -v grep; then
    echo -e "${GREEN}  ✓ Java process is running${NC}"
else
    echo -e "${RED}  ✗ Java process not found${NC}"
fi
echo ""

# 9. Recommendations
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Recommendations${NC}"
echo -e "${BLUE}========================================${NC}"

LOGS_FULL=$(docker logs "${SPRING_CONTAINER}" 2>&1)

if echo "$LOGS_FULL" | grep -i "application failed to start\|application run failed" > /dev/null; then
    echo -e "${RED}⚠ Spring Boot application failed to start${NC}"
    echo "  Check the logs above for the root cause"
    echo "  Common issues:"
    echo "    - Database connection failure"
    echo "    - Missing configuration properties"
    echo "    - Port conflicts"
    echo "    - Bean initialization errors"
elif ! docker exec "${SPRING_CONTAINER}" wget --quiet --tries=1 --spider http://localhost:8080/api/actuator/health 2>&1; then
    echo -e "${YELLOW}⚠ Spring Boot is starting but health endpoint is not ready${NC}"
    echo "  Possible reasons:"
    echo "    - Application is still initializing"
    echo "    - Health check dependencies (DB, Redis) are not ready"
    echo "    - Actuator endpoint is not properly configured"
    echo ""
    echo "  Suggested fixes:"
    echo "    1. Increase health check start_period in docker-compose.yml"
    echo "    2. Check database and Redis connectivity"
    echo "    3. Review application.properties for actuator configuration"
else
    echo -e "${GREEN}✓ Health endpoint is working!${NC}"
    echo "  The health check script might need adjustment"
fi

echo ""
echo -e "${BLUE}========================================${NC}"
