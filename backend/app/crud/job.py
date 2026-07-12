from sqlalchemy.orm import Session
from app.models.job import Job
from app.schemas.job import JobCreate

def get_job(db: Session, job_id: int):
    return db.query(Job).filter(Job.id == job_id).first()

def get_jobs(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Job).offset(skip).limit(limit).all()

def create_job(db: Session, job: JobCreate):
    db_job = Job(
        title=job.title,
        company=job.company,
        location=job.location,
        description=job.description,
        requirements=job.requirements,
        salary=job.salary
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job
