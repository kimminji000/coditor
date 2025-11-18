def render_markdown(kpt: dict) -> str:
    if hasattr(kpt, "model_dump"):
        kpt = kpt.model_dump()

    tries = kpt.get("try", kpt.get("try_", []))

    return f"""
# {kpt.get('date', '')} KPT

### ✅ Keep (잘한 점, 계속 유지할 것)
{format_list(kpt['keep'])}

### ❌ Problem (아쉬운 점, 개선할 점)
{format_list(kpt['problem'])}

### 💡 Try (새롭게 시도할 것, 개선 방법)
{format_list(tries)}
""".strip()


def format_list(items: list) -> str:
    if not items:
        return "- 없음"
    return "\n".join([f"- {item}" for item in items])
