from fastapi import APIRouter

from app.api.routes.auth import router as auth_router
from app.api.routes.users import router as users_router
from app.api.routes.resumes import router as resumes_router
from app.api.routes.jobs import router as jobs_router
from app.api.routes.recommendations import router as recommendations_router
from app.api.routes.applications import router as applications_router

api_router = APIRouter()

api_router.include_router(
    auth_router,
    tags=["Authentication"]
)

api_router.include_router(
    users_router,
    prefix="/users",
    tags=["Users"]
)

api_router.include_router(
    resumes_router,
    prefix="/resumes",
    tags=["Resumes"]
)

api_router.include_router(
    jobs_router,
    prefix="/jobs",
    tags=["Jobs"]
)

api_router.include_router(
    recommendations_router,
    prefix="/recommendations",
    tags=["Recommendations"]
)

api_router.include_router(
    applications_router,
    prefix="/applications",
    tags=["Applications"]
)