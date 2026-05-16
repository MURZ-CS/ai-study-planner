from fastapi import APIRouter, HTTPException, status, Query
from models.study_plan import StudyPlanRequest, StudyPlanResponse
from services.ai_service import AIService
from services.pdf_service import PDFService
from typing import Optional
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/study-plan", tags=["Study Plan"])
ai_service = AIService()

@router.post("/generate", response_model=StudyPlanResponse)
async def generate_study_plan(request: StudyPlanRequest):
    """Original endpoint - generates study plan"""
    try:
        logger.info(f"Generating study plan for {len(request.subjects)} subjects")
        user_input = {
            "subjects": [s.dict() for s in request.subjects],
            "daily_hours": request.daily_hours,
            "preferred_study_time": request.preferred_study_time,
            "include_breaks": request.include_breaks
        }
        plan = ai_service.generate_study_plan(user_input)
        return StudyPlanResponse(**plan)
    except Exception as e:
        logger.error(f"Error in study plan generation: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate-pdf")
async def generate_study_plan_pdf(
    request: StudyPlanRequest,
    user_name: str = Query("Student", description="Name for PDF personalization")
):
    """
    Generate PDF version of study plan
    This endpoint demonstrates file generation in FastAPI
    """
    try:
        # First generate the study plan
        user_input = {
            "subjects": [s.dict() for s in request.subjects],
            "daily_hours": request.daily_hours,
            "preferred_study_time": request.preferred_study_time,
            "include_breaks": request.include_breaks
        }
        plan = ai_service.generate_study_plan(user_input)
        
        # Generate PDF
        pdf_base64 = PDFService.generate_study_plan_pdf(plan, user_name)
        
        return {
            "success": True,
            "pdf_base64": pdf_base64,
            "filename": f"study_plan_{user_name.lower().replace(' ', '_')}.pdf"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"PDF generation failed: {str(e)}")

@router.get("/analytics")
async def get_study_analytics():
    """
    Returns analytics data for dashboard
    Demonstrates data aggregation and statistics
    """
    # This would normally query a database
    # For demo, returning sample analytics
    return {
        "average_study_hours": 4.5,
        "most_productive_time": "Morning (6 AM - 12 PM)",
        "popular_subjects": ["Mathematics", "Computer Science", "Physics"],
        "success_rate": 87,
        "weekly_trend": [4.2, 4.5, 4.8, 5.0, 4.6, 4.3, 3.8]
    }