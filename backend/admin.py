
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from crud import get_contact_messages, delete_contact_message
from security import require_admin
from schemas import ContactResponse


# Create an admin router
router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


# GET: View all contact messages
@router.get(
    "/messages",
    response_model=list[ContactResponse],
    dependencies=[Depends(require_admin)]
)
def list_messages(db: Session = Depends(get_db)):

    messages = get_contact_messages(db)

    return messages


# DELETE: Delete a particular contact message
@router.delete(
    "/messages/{message_id}",
    dependencies=[Depends(require_admin)]
)
def remove_message(
    message_id: int,
    db: Session = Depends(get_db)
):

    deleted = delete_contact_message(db, message_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Contact message not found"
        )

    return {
        "message": "Contact message deleted successfully."
    }
