from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.database.session import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.recommendation import RecommendationResponse
from app.crud.recommendation import get_user_recommendations
from app.services.recommendation_service import recalculate_recommendations

router = APIRouter()

@router.get("/", response_model=List[RecommendationResponse])
def get_recommendations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["candidate", "admin"]:
        raise HTTPException(status_code=403, detail="Only candidates can fetch recommendations.")
    recs = get_user_recommendations(db, current_user.id)
    # Automatically compute matches if the user has a resume but no calculated recommendations
    if not recs and current_user.resume:
        try:
            recalculate_recommendations(db, current_user.id)
            recs = get_user_recommendations(db, current_user.id)
        except Exception as e:
            print("Failed to auto-recalculate recommendations on fetch:", e)
            
    return recs

@router.post("/recalculate")
def trigger_recalculate(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["candidate", "admin"]:
        raise HTTPException(status_code=403, detail="Only candidates can recalculate recommendations.")
    if not current_user.resume:
        raise HTTPException(
            status_code=400,
            detail="Please upload a resume first to run recommendations."
        )
    try:
        recalculate_recommendations(db, current_user.id)
        return {"message": "Recommendations successfully updated."}
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error calculating recommendations: {str(e)}"
        )
