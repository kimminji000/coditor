from langgraph.graph import StateGraph, END
from .agent_state import AgentState
from .nodes import call_model, tool_node

def should_continue(state: AgentState):
    """도구를 계속 호출할지 종료할지 결정합니다."""
    last_message = state["messages"][-1]
    return "continue" if last_message.tool_calls else "end"

def create_agent_graph():
    """LangGraph 기반 에이전트 그래프를 생성합니다."""
    workflow = StateGraph(AgentState)
    workflow.add_node("agent", call_model)
    workflow.add_node("tools", tool_node)

    workflow.set_entry_point("agent")

    workflow.add_conditional_edges(
        "agent",
        should_continue,
        {
            "continue": "tools",
            "end": END,
        },
    )
    workflow.add_edge("tools", "agent")
    return workflow.compile()

# --- 7. 그래프를 서버 시작 시 한 번만 컴파일 ---
print("🚀 Compiling LangGraph Agent... (This should happen only once)")
compiled_agent_graph = create_agent_graph()
print("✅ LangGraph Agent compiled successfully.")
