from sqlalchemy.orm import Session
from app.models.application import Application

def apply_to_job(db: Session, user_id: int, job_id: int):
    # Check if already applied
    existing = db.query(Application).filter(
        Application.user_id == user_id,
        Application.job_id == job_id
    ).first()
    if existing:
        return existing
    
    db_app = Application(user_id=user_id, job_id=job_id, status="Applied")
    db.add(db_app)
    db.commit()
    db.refresh(db_app)
    return db_app

def get_candidate_applications(db: Session, user_id: int):
    return db.query(Application).filter(Application.user_id == user_id).all()

def get_all_applications(db: Session):
    return db.query(Application).all()
