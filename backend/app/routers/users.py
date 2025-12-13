from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from passlib.hash import bcrypt_sha256
from app.database import get_db
from app.schemas import UserCreate, Token
from app.models import User
from app.auth import create_token

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register", response_model=Token)
def register(user: UserCreate, db: Session = Depends(get_db)):
    exists = db.query(User).filter(User.email == user.email).first()
    if exists:
        raise HTTPException(400, "Email already exists")

    new_user = User(
        email=user.email,
        password=bcrypt_sha256.hash(user.password),
        name=user.name
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return Token(access_token=create_token({"id": new_user.id}))


@router.post("/login", response_model=Token)
def login(user: UserCreate, db: Session = Depends(get_db)):
    found = db.query(User).filter(User.email == user.email).first()

    if not found or not bcrypt_sha256.verify(user.password, found.password):
        raise HTTPException(401, "Invalid credentials")

    return Token(access_token=create_token({"id": found.id}))
