import os
import re
from pypdf import PdfReader

# Predefined list of skills to look for in resumes
COMMON_SKILLS = [
    # Languages
    "Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go", "Rust", "Ruby", "PHP", "Swift", "Kotlin", "HTML", "CSS", "SQL",
    # Frameworks & Platforms
    "React", "Angular", "Vue", "Next.js", "Express", "FastAPI", "Django", "Flask", "Spring Boot", "Rails", "Laravel", "Node.js", "ASP.NET",
    # Databases
    "PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite", "Oracle", "Cassandra", "Elasticsearch", "SQL Server",
    # Cloud & DevOps
    "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "Git", "GitHub", "Jenkins", "CI/CD", "Linux", "Ansible",
    # Machine Learning & Data Science
    "Machine Learning", "Deep Learning", "Artificial Intelligence", "PyTorch", "TensorFlow", "Pandas", "NumPy", "Scikit-Learn", "NLP", "Tableau", "PowerBI", "Data Analysis",
    # Concepts & Methodologies
    "Agile", "Scrum", "Microservices", "REST API", "GraphQL", "System Design", "Object-Oriented Programming", "OOP", "Unit Testing"
]

def extract_text_from_pdf(file_path: str) -> str:
    """Extracts raw text from a PDF file using pypdf."""
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Resume file not found at: {file_path}")
    
    text = ""
    try:
        reader = PdfReader(file_path)
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    except Exception as e:
        print(f"Error reading PDF: {e}")
        # Return empty string or fallback text
        return ""
        
    return text.strip()

def extract_skills_from_text(text: str) -> str:
    """Matches raw text against a predefined list of skills (case-insensitive)."""
    if not text:
        return ""
        
    extracted = []
    # Normalize text whitespace and case
    normalized_text = " " + re.sub(r'\s+', ' ', text.lower()) + " "
    
    for skill in COMMON_SKILLS:
        # Create a search pattern: word boundary or special character boundaries
        # For skills like C++, C#, .NET, Node.js we need special handling
        escaped_skill = re.escape(skill.lower())
        
        # Handle custom cases
        if skill.lower() in ["c++", "c#", ".net"]:
            pattern = rf'(?:^|[\s,;]){escaped_skill}(?:$|[\s,;])'
        else:
            pattern = rf'\b{escaped_skill}\b'
            
        if re.search(pattern, normalized_text):
            extracted.append(skill)
            
    return ", ".join(extracted)
