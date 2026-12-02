
from sqlalchemy.orm import Session

from models import ContactMessage
from schemas import ContactCreate


# CREATE: Save a new contact message
def create_contact(db: Session, contact: ContactCreate):

    db_message = ContactMessage(
        name=contact.name,
        email=str(contact.email),
        message=contact.message
    )

    db.add(db_message)

    db.commit()

    db.refresh(db_message)

    return db_message


# READ: Get all contact messages
def get_contact_messages(db: Session):

    messages = (
        db.query(ContactMessage)
        .order_by(ContactMessage.created_at.desc())
        .all()
    )

    return messages


# DELETE: Delete a contact message
def delete_contact_message(db: Session, message_id: int) -> bool:

    record = (
        db.query(ContactMessage)
        .filter(ContactMessage.id == message_id)
        .first()
    )

    if record is None:
        return False

    db.delete(record)

    db.commit()

    return True
