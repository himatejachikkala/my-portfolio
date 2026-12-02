
import secrets

from fastapi import Depends, HTTPException
from fastapi.security import (
    HTTPAuthorizationCredentials,
    HTTPBearer
)

from config import settings


# Extract the Bearer token from the request
bearer_scheme = HTTPBearer(auto_error=False)


# Check whether the supplied token is valid
def require_admin(
    credentials: HTTPAuthorizationCredentials | None = Depends(
        bearer_scheme
    )
):

    # Reject requests without a token
    if credentials is None:
        raise HTTPException(
            status_code=401,
            detail="Missing admin token",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # Compare the supplied token with our secret token
    is_valid = secrets.compare_digest(
        credentials.credentials,
        settings.admin_api_token
    )

    # Reject an incorrect token
    if not is_valid:
        raise HTTPException(
            status_code=401,
            detail="Invalid admin token",
            headers={"WWW-Authenticate": "Bearer"}
        )

    return True
