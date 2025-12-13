from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from psycopg2.extensions import connection as PgConnection

from ..database import get_db
from ..schemas import UserLogin, TokenResponse, RefreshTokenRequest
from ..auth import (
    verify_password,
    create_access_token,
    create_refresh_token,
    decode_token,
)

router = APIRouter(prefix="/auth", tags=["auth"])
security = HTTPBearer()

# -------------------------------------------------
# LOGIN
# -------------------------------------------------
@router.post("/login", response_model=TokenResponse)
def login(data: UserLogin, db: PgConnection = Depends(get_db)):
    cur = db.cursor()
    cur.execute(
        "SELECT id, email, password FROM users WHERE email = %s",
        (data.email,),
    )
    user = cur.fetchone()

    if not user or not verify_password(data.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid credentials",
        )

    user_id = str(user["id"])

    return TokenResponse(
        access_token=create_access_token(user_id),
        refresh_token=create_refresh_token(user_id),
    )


# -------------------------------------------------
# REFRESH TOKEN
# -------------------------------------------------
@router.post("/refresh")
def refresh_token(data: RefreshTokenRequest):
    user_id = decode_token(data.refresh_token, token_type="refresh")

    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
        )

    return {
        "access_token": create_access_token(user_id)
    }


# -------------------------------------------------
# CURRENT USER DEPENDENCY
# -------------------------------------------------
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> str:
    user_id = decode_token(credentials.credentials, token_type="access")

    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )

    return user_id
