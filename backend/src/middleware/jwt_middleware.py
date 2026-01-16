from fastapi import Request, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from src.utils.jwt_utils import verify_token
from typing import Optional

security = HTTPBearer()

class JWTMiddleware:
    def __init__(self):
        pass

    async def __call__(self, request: Request, call_next):
        # Exclude public endpoints from authentication
        if request.url.path in ["/api/auth/login", "/api/auth/register", "/docs", "/redoc", "/openapi.json"]:
            response = await call_next(request)
            return response

        # For other endpoints, check for JWT token
        try:
            credentials: HTTPAuthorizationCredentials = await security(request)
        except HTTPException:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )

        if not credentials:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )

        token = credentials.credentials

        # Verify the token
        credentials_exception = HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

        payload = verify_token(token, credentials_exception)

        # Add user info to request state for later use
        request.state.user_id = payload.get("sub")
        request.state.user_email = payload.get("email")

        # Verify token hasn't expired
        import datetime
        exp_time = payload.get("exp")
        if exp_time and datetime.datetime.fromtimestamp(exp_time) < datetime.datetime.utcnow():
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token has expired",
                headers={"WWW-Authenticate": "Bearer"},
            )

        response = await call_next(request)
        return response