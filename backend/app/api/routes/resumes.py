import os
import uuid
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.resume import ResumeResponse, ResumeUploadResponse
from app.crud.resume import get_user_resume, create_or_update_resume
from app.services.resume_service import extract_text_from_pdf, extract_skills_from_text
from app.services.recommendation_service import recalculate_recommendations

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload", response_model=ResumeUploadResponse)
async def upload_resume(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["candidate", "admin"]:
        raise HTTPException(status_code=403, detail="Only candidates can upload resumes.")
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
    # Generate unique filename to avoid overwrites
    file_ext = os.path.splitext(file.filename)[1]
    unique_filename = f"{uuid.uuid4()}{file_ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)
    
    # Save file to disk
    try:
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")
        
    # Extract text and skills
    try:
        raw_text = extract_text_from_pdf(file_path)
        skills = extract_skills_from_text(raw_text)
    except Exception as e:
        # Clean up file on failure
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"Failed to parse resume: {str(e)}")
        
    # Save to database
    db_resume = create_or_update_resume(
        db=db,
        user_id=current_user.id,
        filename=file.filename,
        file_path=file_path,
        raw_text=raw_text,
        skills=skills
    )
    
    # Recalculate job recommendations automatically
    try:
        recalculate_recommendations(db, current_user.id)
    except Exception as e:
        print("Failed to auto-recalculate recommendations:", e)
        
    return {
        "message": "Resume uploaded and processed successfully",
        "resume": db_resume
    }

@router.get("/me", response_model=ResumeResponse)
def get_my_resume(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["candidate", "admin"]:
        raise HTTPException(status_code=403, detail="Only candidates can fetch resume details.")
    resume = get_user_resume(db, current_user.id)
    if not resume:
        raise HTTPException(status_code=404, detail="No resume uploaded yet.")
    return resume

@router.get("/user/{user_id}", response_model=ResumeResponse)
def get_candidate_resume(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["recruiter", "admin"]:
        raise HTTPException(
            status_code=403,
            detail="Only recruiters and administrators can view candidate resumes."
        )
    resume = get_user_resume(db, user_id)
    if not resume:
        raise HTTPException(status_code=404, detail="No resume uploaded by this candidate.")
    return resume
