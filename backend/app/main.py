from fastapi import FastAPI
from sqlalchemy import text

from app.api.router import api_router
from app.database.database import engine

app = FastAPI(
    title="Job Recommendation Assistant API"
)


@app.get("/")
def home():
    return {"message": "Job Recommendation Assistant API"}


@app.get("/test-db")
def test_db():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT version();"))
        version = result.scalar()

    return {"database": version}


app.include_router(api_router)