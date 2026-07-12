from sqlalchemy.orm import Session
from app.models.resume import Resume

def get_user_resume(db: Session, user_id: int):
    return db.query(Resume).filter(Resume.user_id == user_id).first()

def create_or_update_resume(db: Session, user_id: int, filename: str, file_path: str, raw_text: str, skills: str):
    db_resume = db.query(Resume).filter(Resume.user_id == user_id).first()
    
    if db_resume:
        db_resume.filename = filename
        db_resume.file_path = file_path
        db_resume.raw_text = raw_text
        db_resume.skills = skills
    else:
        db_resume = Resume(
            user_id=user_id,
            filename=filename,
            file_path=file_path,
            raw_text=raw_text,
            skills=skills
        )
        db.add(db_resume)
        
    db.commit()
    db.refresh(db_resume)
    return db_resume
