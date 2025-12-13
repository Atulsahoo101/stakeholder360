from datetime import datetime, timedelta
from typing import Optional

from jose import jwt, JWTError

from .config import JWT_SECRET, JWT_ALGORITHM

ACCESS_TOKEN_HOURS = 8
REFRESH_TOKEN_DAYS = 7


def hash_password(password: str) -> str:
    # TEMPORARY (SSO planned)
    return password


def verify_password(password: str, stored_password: str) -> bool:
    return password == stored_password


def create_access_token(subject: str) -> str:
    now = datetime.utcnow()
    payload = {
        "sub": subject,
        "type": "access",
        "iat": now,
        "exp": now + timedelta(hours=ACCESS_TOKEN_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def create_refresh_token(subject: str) -> str:
    now = datetime.utcnow()
    payload = {
        "sub": subject,
        "type": "refresh",
        "iat": now,
        "exp": now + timedelta(days=REFRESH_TOKEN_DAYS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def decode_token(token: str, token_type: str) -> Optional[str]:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != token_type:
            return None
        return payload.get("sub")
    except JWTError:
        return None
