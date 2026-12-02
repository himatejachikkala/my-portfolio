
from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from config import settings
from database import Base, engine, get_db
from models import ContactMessage
from schemas import ContactCreate, ContactResponse
from crud import create_contact
from admin import router as admin_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Personal Portfolio API",
    description="Backend API for my personal portfolio",
    version="1.0.0",
    lifespan=lifespan
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(admin_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to my Portfolio API",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/about")
def about():
    return {
        "name": "My Portfolio",
        "description": "Personal portfolio backend"
    }


@app.get("/skills")
def get_skills():
    return {
        "skills": [
            "HTML", "CSS", "JavaScript", "Python",
            "FastAPI", "SQL", "MySQL"
        ]
    }


@app.get("/projects")
def get_projects():
    return [
        {
            "id": 1,
            "title": "Personal Portfolio",
            "description": "A responsive portfolio website built using HTML, CSS, JavaScript and FastAPI.",
            "category": "web",
            "link": ""
        },
        {
            "id": 2,
            "title": "Python Practice Project",
            "description": "A Python project demonstrating programming and problem-solving skills.",
            "category": "python",
            "link": ""
        }
    ]


@app.post("/contact", response_model=ContactResponse, status_code=201)
def submit_contact(contact: ContactCreate, db: Session = Depends(get_db)):
    try:
        new_contact = create_contact(db, contact)
        return new_contact
    except Exception as error:
        db.rollback()
        print("Contact submission error:", error)
        raise HTTPException(
            status_code=500,
            detail="Unable to save your message"
        )


@app.get("/api-info")
def api_info():
    return {
        "application": "Personal Portfolio API",
        "version": "1.0.0",
        "documentation": "/docs",
        "endpoints": [
            "/", "/health", "/about", "/skills", "/projects",
            "/contact", "/admin/messages"
        ]
    }
    