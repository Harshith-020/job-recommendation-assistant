from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class ResumeBase(BaseModel):
    filename: str
    file_path: str
    raw_text: Optional[str] = None
    skills: Optional[str] = None

class ResumeResponse(ResumeBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class ResumeUploadResponse(BaseModel):
    message: str
    resume: ResumeResponse
