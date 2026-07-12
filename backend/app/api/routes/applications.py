from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.database.session import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.application import ApplicationResponse, ApplicationCreate
from app.crud.application import apply_to_job, get_candidate_applications, get_all_applications

router = APIRouter()

@router.post("/", response_model=ApplicationResponse)
def create_application(
    payload: ApplicationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["candidate", "admin"]:
        raise HTTPException(
            status_code=403,
            detail="Only candidates can apply to jobs."
        )
    return apply_to_job(db, current_user.id, payload.job_id)

@router.get("/", response_model=List[ApplicationResponse])
def fetch_applications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role in ["recruiter", "admin"]:
        return get_all_applications(db)
    else:
        return get_candidate_applications(db, current_user.id)
