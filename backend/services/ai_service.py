import os
import json
from typing import Dict, Any
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

class AIService:
    """
    AI Service for generating study plans using LLM
    This demonstrates prompt engineering and structured output parsing
    """
    
    def __init__(self):
        """Initialize AI service with API key from environment"""
        self.api_key = os.getenv('OPENAI_API_KEY')
        if not self.api_key:
            raise ValueError("OPENAI_API_KEY not found in environment variables")
        
        self.client = OpenAI(api_key=self.api_key)
        
    def generate_study_plan(self, user_input: Dict[str, Any]) -> Dict[str, Any]:
        """
        Generate a structured study plan using GPT-4
        
        The prompt engineering is CRITICAL here:
        1. Clear role definition (act as expert)
        2. Specific output format (JSON)
        3. Constraints and requirements
        4. Example structure for consistency
        """
        
        # Format subjects for prompt
        subjects_text = "\n".join([
            f"- {s['name']}: Exam on {s['exam_date']}, "
            f"Difficulty {s['difficulty']}/10, Priority {s['priority']}"
            for s in user_input['subjects']
        ])
        
        # PROMPT ENGINEERING - This is the core AI interaction
        prompt = f"""You are an expert study planner and educational consultant. 
Create a detailed, realistic study plan based on the following constraints:

USER INPUT:
Subjects:
{subjects_text}

Daily available study hours: {user_input['daily_hours']} hours
Preferred study time: {user_input.get('preferred_study_time', 'morning')}
Include breaks: {user_input.get('include_breaks', True)}

REQUIREMENTS:
1. Create a balanced daily schedule that doesn't exceed {user_input['daily_hours']} hours
2. Prioritize subjects with:
   - Earliest exam dates
   - Higher difficulty levels
   - Higher priority settings
3. Include revision sessions for previously studied material
4. Add short breaks every 50-60 minutes of study
5. Follow spaced repetition principles for better retention

OUTPUT FORMAT (MUST BE VALID JSON):
{{
    "daily_schedule": {{
        "day_1": "9:00-10:30: Mathematics (Algebra review)\n10:30-10:45: Break\n10:45-12:15: Physics (Chapter 5)...",
        "day_2": "...",
        "day_3": "...",
        "day_4": "...",
        "day_5": "..."
    }},
    "revision_plan": [
        "Day 1 evening: Review Mathematics concepts",
        "Day 3 morning: Active recall for Physics",
        "Weekend: Comprehensive revision of all subjects"
    ],
    "subject_priorities": {{
        "Mathematics": "High priority - Exam in 7 days",
        "Physics": "Medium priority - Exam in 14 days"
    }},
    "total_study_hours": {user_input['daily_hours'] * 5},
    "ai_insights": "Strategic recommendations based on your learning patterns..."
}}

Make the schedule realistic, actionable, and optimized for long-term retention.
Consider that consistent, focused study is better than cramming.
"""

        try:
            # Call OpenAI API with structured prompt
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",  # Using 3.5 for cost efficiency
                messages=[
                    {"role": "system", "content": "You are an expert study planner. Always respond with valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,  # Balanced creativity vs consistency
                max_tokens=1500,
                response_format={"type": "json_object"}  # Force JSON output
            )
            
            # Parse and validate response
            plan_data = json.loads(response.choices[0].message.content)
            
            # Ensure all required fields exist
            required_fields = ['daily_schedule', 'revision_plan', 'subject_priorities', 'total_study_hours', 'ai_insights']
            for field in required_fields:
                if field not in plan_data:
                    plan_data[field] = self._get_default_value(field)
            
            return plan_data
            
        except Exception as e:
            print(f"Error generating study plan: {e}")
            return self._get_fallback_plan(user_input)
    
    def _get_default_value(self, field: str):
        """Provide default values for missing fields"""
        defaults = {
            'daily_schedule': {"day_1": "Unable to generate schedule", "day_2": "Please try again"},
            'revision_plan': ["Review all subjects daily", "Practice problems regularly"],
            'subject_priorities': {"All subjects": "Study based on exam dates"},
            'total_study_hours': 20,
            'ai_insights': "Focus on consistent daily study sessions"
        }
        return defaults.get(field, {})
    
    def _get_fallback_plan(self, user_input: Dict) -> Dict[str, Any]:
        """Fallback plan if AI fails - ensures API always returns something"""
        return {
            "daily_schedule": {
                "day_1": f"Morning: Study highest priority subject\nAfternoon: Review second subject\nTotal: {user_input['daily_hours']} hours",
                "day_2": f"Review all subjects\nPractice problems\nEvening: Light revision"
            },
            "revision_plan": [
                "Daily 30-minute review sessions",
                "Weekend comprehensive revision",
                "Focus on difficult topics first"
            ],
            "subject_priorities": {
                s['name']: f"Priority based on exam on {s['exam_date']}" 
                for s in user_input['subjects']
            },
            "total_study_hours": user_input['daily_hours'] * 5,
            "ai_insights": "Consistent daily study of 2-3 hours is more effective than long cram sessions. Focus on understanding concepts rather than memorization."
        }