from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from typing import Optional

from app.database.session import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.user import UserResponse
from app.core.security import hash_password

router = APIRouter()

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.put("/me", response_model=UserResponse)
def update_me(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user_update.full_name is not None:
        current_user.full_name = user_update.full_name
    if user_update.email is not None:
        if user_update.email != current_user.email:
            existing = db.query(User).filter(User.email == user_update.email).first()
            if existing:
                raise HTTPException(status_code=400, detail="Email already registered")
            current_user.email = user_update.email
    if user_update.password is not None and len(user_update.password) > 0:
        current_user.password = hash_password(user_update.password)
        
    db.commit()
    db.refresh(current_user)
    return current_user

from typing import List
from app.models.job import Job
from app.models.application import Application

@router.get("/", response_model=List[UserResponse])
def list_users(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only administrators can list users."
        )
    return db.query(User).all()

@router.get("/stats")
def get_system_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only administrators can access system stats."
        )
    
    candidates_count = db.query(User).filter(User.role == "candidate").count()
    recruiters_count = db.query(User).filter(User.role == "recruiter").count()
    jobs_count = db.query(Job).count()
    applications_count = db.query(Application).count()
    
    return {
        "candidates": candidates_count,
        "recruiters": recruiters_count,
        "jobs": jobs_count,
        "applications": applications_count
    }
