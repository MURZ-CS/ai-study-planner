from pydantic import BaseModel, Field, validator
from typing import List, Optional
from datetime import datetime

class SubjectInput(BaseModel):
    """Model for individual subject input"""
    name: str = Field(..., description="Subject name")
    exam_date: str = Field(..., description="Exam date in YYYY-MM-DD format")
    difficulty: int = Field(5, ge=1, le=10, description="Difficulty level 1-10")
    priority: str = Field("medium", description="Priority: high, medium, low")
    
    @validator('exam_date')
    def validate_date(cls, v):
        try:
            datetime.strptime(v, '%Y-%m-%d')
            return v
        except ValueError:
            raise ValueError('Date must be in YYYY-MM-DD format')

class StudyPlanRequest(BaseModel):
    """Request model for study plan generation"""
    subjects: List[SubjectInput]
    daily_hours: float = Field(..., gt=0, le=16, description="Available study hours per day")
    preferred_study_time: Optional[str] = Field("morning", description="Morning, afternoon, evening")
    include_breaks: bool = Field(True, description="Include break times in schedule")
    
class StudyPlanResponse(BaseModel):
    """Response model for study plan"""
    daily_schedule: dict
    revision_plan: List[str]
    subject_priorities: dict
    total_study_hours: float
    ai_insights: str