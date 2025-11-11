"""
MCP GitHub 클라이언트 테스트 라우터
"""

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import Optional, Any

router = APIRouter(prefix="/mcp", tags=["MCP GitHub"])


class MCPToolRequest(BaseModel):
    tool_name: str
    arguments: dict


class GitHubRepoRequest(BaseModel):
    owner: str
    repo: str
    path: Optional[str] = None


@router.get("/tools")
async def list_mcp_tools(request: Request):
    """
    MCP 서버에서 사용 가능한 도구 목록 조회
    """
    try:
        mcp_client = request.app.state.mcp_client
        tools = mcp_client.list_tools()
        return {"tools": tools}
    except AttributeError:
        raise HTTPException(status_code=503, detail="MCP 클라이언트가 초기화되지 않았습니다")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"MCP 도구 목록 조회 실패: {str(e)}")


@router.post("/tools/call")
async def call_mcp_tool(request: Request, tool_request: MCPToolRequest):
    """
    MCP 도구 호출 (범용)

    예시:
    ```json
    {
        "tool_name": "search_repositories",
        "arguments": {
            "query": "fastapi machine learning",
            "maxResults": 5
        }
    }
    ```
    """
    try:
        mcp_client = request.app.state.mcp_client
        result = mcp_client.call_tool(tool_request.tool_name, tool_request.arguments)
        return {"result": result}
    except AttributeError:
        raise HTTPException(status_code=503, detail="MCP 클라이언트가 초기화되지 않았습니다")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"MCP 도구 호출 실패: {str(e)}")


@router.get("/search")
async def search_repositories(request: Request, query: str, max_results: int = 5):
    """
    GitHub 저장소 검색 (MCP 사용)

    Args:
        query: 검색어
        max_results: 최대 결과 수
    """
    try:
        mcp_client = request.app.state.mcp_client
        result = mcp_client.call_tool(
            "search_repositories",
            {"query": query, "maxResults": max_results}
        )
        return {"query": query, "results": result}
    except AttributeError:
        raise HTTPException(status_code=503, detail="MCP 클라이언트가 초기화되지 않았습니다")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"저장소 검색 실패: {str(e)}")


@router.post("/file")
async def get_file_contents(request: Request, repo_request: GitHubRepoRequest):
    """
    GitHub 파일 내용 가져오기 (MCP 사용)

    예시:
    ```json
    {
        "owner": "tiangolo",
        "repo": "fastapi",
        "path": "README.md"
    }
    ```
    """
    try:
        mcp_client = request.app.state.mcp_client

        arguments = {
            "owner": repo_request.owner,
            "repo": repo_request.repo
        }

        if repo_request.path:
            arguments["path"] = repo_request.path

        result = mcp_client.call_tool("get_file_contents", arguments)
        return {"file": result}
    except AttributeError:
        raise HTTPException(status_code=503, detail="MCP 클라이언트가 초기화되지 않았습니다")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"파일 가져오기 실패: {str(e)}")


@router.get("/repo/{owner}/{repo}")
async def get_repository_info(request: Request, owner: str, repo: str):
    """
    GitHub 저장소 정보 가져오기 (MCP 사용)
    """
    try:
        mcp_client = request.app.state.mcp_client
        result = mcp_client.call_tool(
            "get_repository_info",
            {"owner": owner, "repo": repo}
        )
        return {"repository": result}
    except AttributeError:
        raise HTTPException(status_code=503, detail="MCP 클라이언트가 초기화되지 않았습니다")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"저장소 정보 가져오기 실패: {str(e)}")
