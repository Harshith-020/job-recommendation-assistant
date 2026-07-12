from pydantic import BaseModel
from datetime import datetime
from app.schemas.job import JobResponse
from app.schemas.user import UserResponse

class ApplicationCreate(BaseModel):
    job_id: int

class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    status: str
    applied_at: datetime
    
    job: JobResponse
    user: UserResponse

    class Config:
        from_attributes = True
