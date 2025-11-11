"""
GitHub MCP 클라이언트
Model Context Protocol (MCP) stdio 방식으로 GitHub 서버와 통신
"""

import json
import subprocess
import threading
import queue
import os
from typing import Dict, Any, Optional
import logging

logger = logging.getLogger(__name__)


class MCPClient:
    """
    MCP stdio 프로토콜 클라이언트
    subprocess로 MCP 서버를 실행하고 stdin/stdout으로 JSON-RPC 통신
    """

    def __init__(self, server_command: list, env: Optional[Dict[str, str]] = None):
        """
        Args:
            server_command: MCP 서버 실행 명령어 (예: ["node", "/path/to/server"])
            env: 환경 변수 (GITHUB_TOKEN 등)
        """
        self.server_command = server_command
        self.env = {**os.environ.copy(), **(env or {})}
        self.process: Optional[subprocess.Popen] = None
        self.request_id = 0
        self.response_queue: queue.Queue = queue.Queue()
        self.reader_thread: Optional[threading.Thread] = None
        self.running = False

    def start(self):
        """MCP 서버 프로세스 시작"""
        try:
            logger.info(f"MCP 서버 시작: {' '.join(self.server_command)}")
            self.process = subprocess.Popen(
                self.server_command,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                env=self.env,
                text=True,
                bufsize=1,
            )

            # stdout 읽기 스레드 시작
            self.running = True
            self.reader_thread = threading.Thread(target=self._read_responses, daemon=True)
            self.reader_thread.start()

            logger.info("MCP 서버 시작 완료")
        except Exception as e:
            logger.error(f"MCP 서버 시작 실패: {e}")
            raise

    def stop(self):
        """MCP 서버 프로세스 종료"""
        self.running = False
        if self.process:
            try:
                self.process.stdin.close()
                self.process.terminate()
                self.process.wait(timeout=5)
                logger.info("MCP 서버 종료")
            except Exception as e:
                logger.error(f"MCP 서버 종료 중 오류: {e}")
                self.process.kill()

    def _read_responses(self):
        """stdout에서 응답 읽기 (별도 스레드)"""
        try:
            while self.running and self.process and self.process.stdout:
                line = self.process.stdout.readline()
                if not line:
                    break

                try:
                    response = json.loads(line.strip())
                    self.response_queue.put(response)
                except json.JSONDecodeError as e:
                    logger.warning(f"JSON 파싱 실패: {line.strip()}, 오류: {e}")
        except Exception as e:
            logger.error(f"응답 읽기 오류: {e}")

    def call(self, method: str, params: Optional[Dict[str, Any]] = None, timeout: int = 30) -> Dict[str, Any]:
        """
        MCP 서버에 JSON-RPC 호출

        Args:
            method: 호출할 메서드 (예: "tools/call")
            params: 메서드 파라미터
            timeout: 응답 대기 시간 (초)

        Returns:
            JSON-RPC 응답의 result 필드
        """
        if not self.process or self.process.poll() is not None:
            raise RuntimeError("MCP 서버가 실행 중이지 않습니다")

        self.request_id += 1
        request = {
            "jsonrpc": "2.0",
            "method": method,
            "params": params or {},
            "id": self.request_id,
        }

        try:
            # 요청 전송
            request_json = json.dumps(request) + "\n"
            self.process.stdin.write(request_json)
            self.process.stdin.flush()
            logger.debug(f"MCP 요청: {request}")

            # 응답 대기
            response = self.response_queue.get(timeout=timeout)
            logger.debug(f"MCP 응답: {response}")

            # 에러 확인
            if "error" in response:
                error = response["error"]
                raise RuntimeError(f"MCP 오류: {error.get('message', 'Unknown error')}")

            return response.get("result", {})

        except queue.Empty:
            raise TimeoutError(f"MCP 서버 응답 시간 초과 (method: {method})")
        except Exception as e:
            logger.error(f"MCP 호출 실패: {e}")
            raise

    def list_tools(self) -> list:
        """사용 가능한 도구 목록 조회"""
        result = self.call("tools/list")
        return result.get("tools", [])

    def call_tool(self, tool_name: str, arguments: Dict[str, Any]) -> Any:
        """
        MCP 도구 호출

        Args:
            tool_name: 도구 이름 (예: "get_file_contents", "search_repositories")
            arguments: 도구 인자

        Returns:
            도구 실행 결과
        """
        params = {"name": tool_name, "arguments": arguments}
        result = self.call("tools/call", params)
        return result.get("content", [])


# 전역 MCP 클라이언트 인스턴스
_mcp_client: Optional[MCPClient] = None


def get_mcp_client() -> MCPClient:
    """전역 MCP 클라이언트 인스턴스 반환"""
    if _mcp_client is None:
        raise RuntimeError("MCP 클라이언트가 초기화되지 않았습니다")
    return _mcp_client


def init_mcp_client(github_token: str) -> MCPClient:
    """
    MCP 클라이언트 초기화

    Args:
        github_token: GitHub Personal Access Token

    Returns:
        초기화된 MCP 클라이언트
    """
    global _mcp_client

    # MCP 서버 명령어 (npx로 실행)
    server_command = ["npx", "-y", "@modelcontextprotocol/server-github"]

    env = {"GITHUB_PERSONAL_ACCESS_TOKEN": github_token}

    _mcp_client = MCPClient(server_command, env)
    _mcp_client.start()

    return _mcp_client


def shutdown_mcp_client():
    """MCP 클라이언트 종료"""
    global _mcp_client
    if _mcp_client:
        _mcp_client.stop()
        _mcp_client = None
