from fastapi import FastAPI
from src.api import auth, tasks, config
from fastapi.middleware.cors import CORSMiddleware
from fastapi import Request
from src.utils.jwt_utils import verify_token
from fastapi import HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Validate required environment variables at startup
required_env_vars = [
    "DATABASE_URL",
    "BETTER_AUTH_SECRET"
]

missing_vars = [var for var in required_env_vars if not os.getenv(var)]

if missing_vars:
    raise RuntimeError(f"Missing required environment variables: {', '.join(missing_vars)}")

app = FastAPI(title="Todo API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# JWT authentication middleware using a route decorator
security = HTTPBearer()

@app.middleware("http")
async def jwt_auth_middleware(request: Request, call_next):
    # Exclude public endpoints from authentication
    if request.url.path in ["/api/auth/login", "/api/auth/register", "/", "/docs", "/redoc", "/openapi.json"]:
        response = await call_next(request)
        return response

    # For other endpoints, check for JWT token
    try:
        credentials: HTTPAuthorizationCredentials = await security.__call__(request)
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

# Include API routes
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(tasks.router, prefix="/api/tasks", tags=["tasks"])
app.include_router(config.router, prefix="/api/config", tags=["config"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app,host="0.0.0.0", port=8000)