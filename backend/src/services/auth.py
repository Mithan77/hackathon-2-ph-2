from sqlmodel import Session, select
from src.models.user import User, UserCreate, UserLogin
from passlib.context import CryptContext
from typing import Optional
import uuid

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plain password against a hashed password
    """
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """
    Generate a hash for the given password
    """
    return pwd_context.hash(password)


def create_user(user_data: UserCreate, db_session: Session) -> User:
    """
    Create a new user with the given data
    """
    # Check if user with this email already exists
    existing_user = db_session.exec(select(User).where(User.email == user_data.email)).first()
    if existing_user:
        raise ValueError("Email already registered")
    
    # Create new user
    hashed_password = get_password_hash(user_data.password)
    db_user = User(email=user_data.email, hashed_password=hashed_password)
    db_session.add(db_user)
    db_session.commit()
    db_session.refresh(db_user)
    return db_user


def authenticate_user(email: str, password: str, db_session: Session) -> Optional[User]:
    """
    Authenticate a user with the given email and password
    """
    user = db_session.exec(select(User).where(User.email == email)).first()
    if not user or not verify_password(password, user.hashed_password):
        return None
    return user