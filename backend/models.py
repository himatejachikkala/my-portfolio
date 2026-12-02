
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from database import Base


# ========================================
# 1. CONTACT MESSAGE MODEL
# ========================================

class ContactMessage(Base):

    # Actual MySQL table name.
    __tablename__ = "contact_messages"


    # ====================================
    # 2. TABLE COLUMNS
    # ====================================

    # Unique ID for every message.
    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )


    # Visitor's name.
    name = Column(
        String(100),
        nullable=False
    )


    # Visitor's email address.
    email = Column(
        String(254),
        nullable=False,
        index=True
    )


    # Visitor's message.
    message = Column(
        Text,
        nullable=False
    )


    # Message creation time.
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
