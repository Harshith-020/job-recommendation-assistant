from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.schemas.job import JobResponse

class RecommendationBase(BaseModel):
    user_id: int
    job_id: int
    score: float
    feedback: Optional[str] = None

class RecommendationResponse(RecommendationBase):
    id: int
    created_at: datetime
    job: JobResponse

    class Config:
        from_attributes = True
