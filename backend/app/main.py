import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.database.database import engine, SessionLocal
from app.database.base import Base
from app.models.user import User
from app.models.resume import Resume
from app.models.job import Job
from app.models.recommendation import Recommendation
from app.models.application import Application

# Create database tables automatically
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Job Recommendation Assistant API"
)

# Allow origins including localhost, vercel deployments, etc.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_origin_regex="https://.*\\.vercel\\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    # Ensure upload directory exists
    os.makedirs("uploads", exist_ok=True)
    
    # Seed sample jobs if empty
    db = SessionLocal()
    try:
        # Seed or update admin user
        from app.core.security import hash_password
        admin_user = db.query(User).filter(User.email == "admin@gmail.com").first()
        if admin_user:
            admin_user.password = hash_password("admin123")
            admin_user.role = "admin"
            db.commit()
            print("Successfully updated admin credentials.")
        else:
            new_admin = User(
                full_name="Administrator",
                email="admin@gmail.com",
                password=hash_password("admin123"),
                role="admin"
            )
            db.add(new_admin)
            db.commit()
            print("Successfully seeded admin user.")

        if db.query(Job).count() == 0:
            sample_jobs = [
                Job(
                    title="Python Backend Developer",
                    company="TechCorp Solutions",
                    location="San Francisco, CA (Hybrid)",
                    description="Build scalable backend microservices. Design databases, optimize queries, and integrate third-party APIs.",
                    requirements="Python, FastAPI, Django, PostgreSQL, Docker, REST API, Git",
                    salary="$110,000 - $140,000"
                ),
                Job(
                    title="Frontend React Developer",
                    company="WebFlow Studio",
                    location="Remote",
                    description="Implement state-of-the-art interactive user interfaces. Work with design systems, Redux/Context API, and APIs.",
                    requirements="JavaScript, TypeScript, React, HTML, CSS, Next.js, REST API, Git",
                    salary="$95,000 - $125,000"
                ),
                Job(
                    title="Data Scientist / ML Engineer",
                    company="Insights AI",
                    location="New York, NY",
                    description="Build predictive machine learning models and handle natural language processing pipelines.",
                    requirements="Python, Machine Learning, Deep Learning, PyTorch, TensorFlow, Pandas, NumPy, Scikit-Learn, SQL",
                    salary="$135,000 - $165,000"
                ),
                Job(
                    title="Cloud & DevOps Engineer",
                    company="CloudScale Systems",
                    location="Seattle, WA",
                    description="Automate CI/CD deployment pipelines, manage container orchestration with Kubernetes, and orchestrate cloud networks.",
                    requirements="AWS, Kubernetes, Docker, Terraform, Jenkins, CI/CD, Linux, Git",
                    salary="$125,000 - $155,000"
                ),
                Job(
                    title="Java Spring Developer",
                    company="Enterprise Solutions",
                    location="Chicago, IL",
                    description="Architect enterprise system backends, secure services with OAuth2, and write test suites.",
                    requirements="Java, Spring Boot, MySQL, Microservices, REST API, Agile, Unit Testing",
                    salary="$105,000 - $135,000"
                )
            ]
            db.add_all(sample_jobs)
            db.commit()
            print("Successfully seeded database with sample jobs.")
    except Exception as e:
        print("Error seeding database:", e)
    finally:
        db.close()

app.include_router(api_router)

@app.get("/")
def home():
    return {"message": "Job Recommendation Assistant API"}