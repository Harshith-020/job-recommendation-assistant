from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.crud.user import create_user, get_user_by_email
from app.schemas.user import UserCreate


def register_user(db: Session, user: UserCreate):
    existing_user = get_user_by_email(db, user.email)

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    return create_user(db, user)

from app.core.security import verify_password, create_access_token
from app.schemas.auth import LoginRequest


def login_user(db: Session, login_data: LoginRequest):

    user = get_user_by_email(db, login_data.email)

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(login_data.password, user.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={"sub": user.email}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }