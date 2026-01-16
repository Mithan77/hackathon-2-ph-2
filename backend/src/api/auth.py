from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import Dict
from src.database import get_session
from src.models.user import User, UserCreate, UserLogin
from src.services.auth import create_user, authenticate_user
from src.middleware.jwt_middleware import create_access_token
from src.models.user import UserRead

router = APIRouter()


@router.post("/register", response_model=UserRead)
def register(user_data: UserCreate, db_session: Session = Depends(get_session)):
    """
    Register a new user
    """
    try:
        db_user = create_user(user_data, db_session)
        # Return only the necessary fields for UserRead
        return UserRead(
            id=db_user.id,
            email=db_user.email,
            created_at=db_user.created_at,
            updated_at=db_user.updated_at,
            is_active=db_user.is_active
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(e)
        )


@router.post("/login")
def login(user_data: UserLogin, db_session: Session = Depends(get_session)):
    """
    Authenticate user and return JWT token
    """
    user = authenticate_user(user_data.email, user_data.password, db_session)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": str(user.id), "email": user.email})
    
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


@router.post("/logout")
def logout():
    """
    Logout user (client-side token removal)
    """
    # In a stateless JWT system, the server doesn't store tokens
    # So logout is handled on the client side by removing the token
    return {"message": "Logged out successfully"}