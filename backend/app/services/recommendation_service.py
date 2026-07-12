import numpy as np
from sqlalchemy.orm import Session
from app.crud.resume import get_user_resume
from app.crud.job import get_jobs
from app.crud.recommendation import clear_user_recommendations, save_recommendation

import os

# Dual-mode similarity engine
has_sentence_transformers = False
model = None

LOW_MEMORY_MODE = os.getenv("LOW_MEMORY_MODE", "false").lower() == "true" or os.getenv("RENDER") == "true"

if not LOW_MEMORY_MODE:
    try:
        from sentence_transformers import SentenceTransformer
        # Load small and efficient model for semantic analysis
        model = SentenceTransformer("all-MiniLM-L6-v2")
        has_sentence_transformers = True
        print("SentenceTransformers model 'all-MiniLM-L6-v2' loaded successfully.")
    except Exception as e:
        print("SentenceTransformers failed to load, falling back to TF-IDF:", e)
else:
    print("LOW_MEMORY_MODE is active. Skipping SentenceTransformers to conserve memory.")

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def calculate_tfidf_similarity(resume_text: str, job_texts: list[str]) -> list[float]:
    """Calculates TF-IDF cosine similarity between resume and list of jobs."""
    if not job_texts:
        return []
    corpus = [resume_text] + job_texts
    try:
        vectorizer = TfidfVectorizer(stop_words='english')
        tfidf_matrix = vectorizer.fit_transform(corpus)
        resume_vector = tfidf_matrix[0]
        job_vectors = tfidf_matrix[1:]
        similarities = cosine_similarity(resume_vector, job_vectors).flatten()
        return [float(score) for score in similarities]
    except Exception as e:
        print("TF-IDF similarity calculation error:", e)
        return [0.0] * len(job_texts)

def calculate_semantic_similarity(resume_text: str, job_texts: list[str]) -> list[float]:
    """Calculates embeddings-based similarity using SentenceTransformers."""
    if not job_texts:
        return []
    try:
        resume_emb = model.encode(resume_text, show_progress_bar=False)
        job_embs = model.encode(job_texts, show_progress_bar=False)
        
        # Manual cosine similarity computation
        # normalize vectors
        resume_norm = resume_emb / np.linalg.norm(resume_emb)
        job_norms = job_embs / np.linalg.norm(job_embs, axis=1, keepdims=True)
        
        similarities = np.dot(job_norms, resume_norm)
        return [float(score) for score in similarities]
    except Exception as e:
        print("Semantic similarity error, running TF-IDF fallback:", e)
        return calculate_tfidf_similarity(resume_text, job_texts)

def recalculate_recommendations(db: Session, user_id: int):
    """Wipes old recommendations for user and recalculates them based on active resume."""
    resume = get_user_resume(db, user_id)
    if not resume or not resume.raw_text:
        clear_user_recommendations(db, user_id)
        return

    jobs = get_jobs(db)
    if not jobs:
        clear_user_recommendations(db, user_id)
        return

    job_texts = []
    for job in jobs:
        reqs = job.requirements if job.requirements else ""
        loc = job.location if job.location else ""
        job_texts.append(f"{job.title} {job.company} {loc} {job.description} {reqs}")

    resume_text = f"{resume.skills if resume.skills else ''} {resume.raw_text}"

    if has_sentence_transformers and model is not None:
        scores = calculate_semantic_similarity(resume_text, job_texts)
    else:
        scores = calculate_tfidf_similarity(resume_text, job_texts)

    clear_user_recommendations(db, user_id)

    for i, job in enumerate(jobs):
        score = float(scores[i])
        score = max(0.0, min(1.0, score))  # bound score between 0.0 and 1.0
        # If score is a NaN, default to 0
        if np.isnan(score):
            score = 0.0
        save_recommendation(db, user_id, job.id, score)
