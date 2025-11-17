from pydantic import BaseModel
from typing import List, Dict, Literal

# --- L2L 컨텍스트 객체 스키마 ---

class AnalysisMetadata(BaseModel):
    analyzed_at: str
    confidence_score: int

# --- chatbot_context (최상위 요약본) ---

class ChatbotContextTags(BaseModel):
    level: str
    primary_language: str
    strength_category: str
    weakness_category: str
    keywords: List[str]

class ChatbotContext(BaseModel):
    summary: str
    tags: ChatbotContextTags

# --- key_metrics (정량 지표) ---

class WeeklyPattern(BaseModel):
    """'weekly_pattern_90d' 딕셔너리를 대체하는 객체 리스트 (OpenAI 스키마 호환용)"""
    day: str  # "mon", "tue", "wed", "thu", "fri", "sat", "sun"
    count: int

class ActivityMetrics(BaseModel):
    recent_events_90d: int
    weekly_pattern_90d: List[WeeklyPattern] # ⬅️ 수정 완료
    status: Literal['HIGH', 'MEDIUM', 'LOW', 'NONE']

class LanguageUsage(BaseModel):
    """'language_bytes' 딕셔너리를 대체하는 객체 리스트 (OpenAI 스키마 호환용)"""
    language: str
    bytes: int

class TechnicalMetrics(BaseModel):
    language_usage: List[LanguageUsage] # ⬅️ 수정 완료
    language_count: int
    primary_language: str

class QualityMetrics(BaseModel):
    pr_approval_rate_percent: float
    readme_coverage_percent: float
    review_comment_count: int

class CollaborationMetrics(BaseModel):
    external_pr_count: int
    team_project_ratio_percent: float
    status: Literal['HIGH_WRITE_LOW_READ', 'BALANCED', 'LOW', 'NONE']

class GrowthMetrics(BaseModel):
    status: Literal['ANALYZED', 'NOT_ANALYZED']

class KeyMetrics(BaseModel):
    activity: ActivityMetrics
    technical: TechnicalMetrics
    quality: QualityMetrics
    collaboration: CollaborationMetrics
    growth: GrowthMetrics

# --- overall_assessment (레벨 판정) ---

class OverallAssessment(BaseModel):
    level: Literal['junior', 'mid', 'senior']
    level_score: int
    level_reasoning: str


# --- [최종] Main Model ---
class UserAnalysisResult(BaseModel):
    analysis_metadata: AnalysisMetadata
    chatbot_context: ChatbotContext
    key_metrics: KeyMetrics
    overall_assessment: OverallAssessment