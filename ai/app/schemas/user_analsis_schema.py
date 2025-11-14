# schemas/user_analysis_schema.py

from pydantic import BaseModel
from typing import List, Dict, Optional

# 내부 모델부터 정의
class AnalysisMetadata(BaseModel):
    analyzed_at: str
    confidence_score: int

class OverallAssessment(BaseModel):
    level: str
    level_score: int
    level_reasoning: str

class ScoreItem(BaseModel):
    score: int
    reasoning: str

class CategoryScores(BaseModel):
    activity: ScoreItem
    technical: ScoreItem
    quality: ScoreItem
    collaboration: ScoreItem
    growth: ScoreItem

class Strength(BaseModel):
    category: str
    description: str
    evidence: str

class Improvement(BaseModel):
    category: str
    description: str
    current_value: str
    target_value: str
    action_items: List[str]

class RecommendedPath(BaseModel):
    next_3_months: List[str]
    next_6_months: List[str]

class ChatbotContextTags(BaseModel):
    level: str
    primary_language: str
    strength_category: str
    weakness_category: str
    keywords: List[str]

class ChatbotContext(BaseModel):
    summary: str
    tags: ChatbotContextTags

# --- 최종 출력 모델 ---
class UserAnalysisResult(BaseModel):
    analysis_metadata: AnalysisMetadata
    overall_assessment: OverallAssessment
    category_scores: CategoryScores
    strengths: List[Strength]
    improvements: List[Improvement]
    recommended_path: RecommendedPath
    chatbot_context: ChatbotContext