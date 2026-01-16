import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine
from sqlmodel.pool import StaticPool
from backend.src.main import app
from backend.src.database import get_session
from backend.src.models.user import User
from backend.src.models.task import Task


# Set up a test database
@pytest.fixture(name="session")
def session_fixture():
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        yield session


@pytest.fixture(name="client")
def client_fixture(session: Session):
    def get_session_override():
        return session

    app.dependency_overrides[get_session] = get_session_override
    client = TestClient(app)
    yield client
    app.dependency_overrides.clear()


def test_create_task(client: TestClient, session: Session):
    # First register and login a user to get a token
    client.post("/api/auth/register", json={
        "email": "test@example.com",
        "password": "password123"
    })
    
    login_response = client.post("/api/auth/login", json={
        "email": "test@example.com",
        "password": "password123"
    })
    
    token = login_response.json()["access_token"]
    
    # Create a task with the token
    response = client.post("/api/tasks/", 
                          json={"title": "Test Task", "description": "A test task"},
                          headers={"Authorization": f"Bearer {token}"})
    
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test Task"
    assert data["description"] == "A test task"
    assert data["completed"] is False


def test_get_tasks(client: TestClient, session: Session):
    # First register and login a user to get a token
    client.post("/api/auth/register", json={
        "email": "test2@example.com",
        "password": "password123"
    })
    
    login_response = client.post("/api/auth/login", json={
        "email": "test2@example.com",
        "password": "password123"
    })
    
    token = login_response.json()["access_token"]
    
    # Create a task
    client.post("/api/tasks/", 
                json={"title": "Test Task", "description": "A test task"},
                headers={"Authorization": f"Bearer {token}"})
    
    # Get tasks
    response = client.get("/api/tasks/", 
                         headers={"Authorization": f"Bearer {token}"})
    
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == "Test Task"