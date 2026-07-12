from sqlalchemy.orm import Session
from app.models.recommendation import Recommendation

def get_user_recommendations(db: Session, user_id: int):
    return (
        db.query(Recommendation)
        .filter(Recommendation.user_id == user_id)
        .order_by(Recommendation.score.desc())
        .all()
    )

def clear_user_recommendations(db: Session, user_id: int):
    db.query(Recommendation).filter(Recommendation.user_id == user_id).delete()
    db.commit()

def save_recommendation(db: Session, user_id: int, job_id: int, score: float):
    db_rec = Recommendation(
        user_id=user_id,
        job_id=job_id,
        score=score
    )
    db.add(db_rec)
    db.commit()
    db.refresh(db_rec)
    return db_rec
