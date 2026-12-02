
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from config import settings


# ========================================
# 1. DATABASE URL
# ========================================

DATABASE_URL = settings.database_url


# ========================================
# 2. CREATE DATABASE ENGINE
# ========================================

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    echo=False
)


# ========================================
# 3. CREATE SESSION FACTORY
# ========================================

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


# ========================================
# 4. CREATE BASE CLASS
# ========================================

Base = declarative_base()


# ========================================
# 5. DATABASE SESSION DEPENDENCY
# ========================================

def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()
