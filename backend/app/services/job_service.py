from sqlalchemy.orm import Session
from app.crud.job import get_jobs, get_job, create_job
from app.schemas.job import JobCreate

def list_all_jobs(db: Session):
    return get_jobs(db)

def get_job_by_id(db: Session, job_id: int):
    return get_job(db, job_id)

def add_new_job(db: Session, job: JobCreate):
    return create_job(db, job)
