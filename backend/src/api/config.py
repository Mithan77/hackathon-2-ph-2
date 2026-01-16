from fastapi import APIRouter
from datetime import datetime
import os

router = APIRouter()

@router.get("/health")
def get_health_status():
    """Check system health and configuration"""
    # Check if required environment variables are set
    db_url_set = bool(os.getenv("DATABASE_URL"))
    jwt_secret_set = bool(os.getenv("BETTER_AUTH_SECRET"))
    
    config_valid = db_url_set and jwt_secret_set
    
    return {
        "status": "healthy" if config_valid else "degraded",
        "timestamp": datetime.utcnow().isoformat(),
        "config_valid": config_valid,
        "checks": {
            "database_url_configured": db_url_set,
            "jwt_secret_configured": jwt_secret_set
        }
    }

@router.get("/ready")
def get_readiness_status():
    """Check if system is ready to serve requests"""
    # In a real application, you might check database connectivity, etc.
    # For now, we'll just return that we're ready
    return {
        "ready": True,
        "timestamp": datetime.utcnow().isoformat(),
        "details": {
            "message": "Application is ready to serve requests",
            "uptime_check": True
        }
    }