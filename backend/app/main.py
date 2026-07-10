from fastapi import FastAPI
from sqlalchemy import text

from app.database.database import engine

app = FastAPI()


@app.get("/")
def home():
    return {"message": "Job Recommendation Assistant API"}


@app.get("/test-db")
def test_db():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT version();"))
        version = result.scalar()

    return {"database": version}