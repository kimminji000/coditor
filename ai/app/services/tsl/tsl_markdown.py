from app.schemas.tsl_schema import TSLSchema


def tsl_to_markdown(tsl: TSLSchema) -> str:
    md = []

    md.append(f"# 🛠️ Troubleshooting Log ({tsl.date})\n")

    md.append("## 1. 🔍 문제 개요")
    md.extend(f"- {item}" for item in tsl.overview)
    md.append("")

    md.append("## 2. ❗ 오류 코드 및 오류 메시지")
    md.extend(f"- {item}" for item in tsl.error_details)
    md.append("")

    md.append("## 3. 🧠 원인 분석")
    md.extend(f"- {item}" for item in tsl.analysis)
    md.append("")

    md.append("## 4. 🛠️ 해결책")
    md.extend(f"- {item}" for item in tsl.solution)
    md.append("")

    md.append("## 5. 📚 교훈 및 주의 사항")
    md.extend(f"- {item}" for item in tsl.lessons)
    md.append("")

    return "\n".join(md)
