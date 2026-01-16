# Data Model: Multi-User Task Management with Authentication

## Phase 1: Design & Contracts

### Entity: User
- **Fields**:
  - id (UUID/Integer): Unique identifier for the user
  - email (String): User's email address (unique, required)
  - hashed_password (String): Hashed password for authentication
  - created_at (DateTime): Timestamp when user account was created
  - updated_at (DateTime): Timestamp when user account was last updated
  - is_active (Boolean): Whether the user account is active

- **Validation Rules**:
  - Email must be a valid email format
  - Email must be unique across all users
  - Password must meet minimum complexity requirements
  - All required fields must be present

- **Relationships**:
  - One-to-many with Task entity (one user can have many tasks)

### Entity: Task
- **Fields**:
  - id (UUID/Integer): Unique identifier for the task
  - title (String): Task title (required)
  - description (Text): Optional detailed description of the task
  - completed (Boolean): Whether the task is completed (default: false)
  - user_id (UUID/Integer): Foreign key linking to the owning user (required)
  - created_at (DateTime): Timestamp when task was created
  - updated_at (DateTime): Timestamp when task was last updated

- **Validation Rules**:
  - Title must be present and not empty
  - User_id must reference an existing user
  - Completed status must be a boolean value

- **State Transitions**:
  - New task: completed = false
  - Task completion: completed = true
  - Task reactivation: completed = false

- **Relationships**:
  - Many-to-one with User entity (many tasks belong to one user)

### Database Schema (SQLModel)

```python
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
from typing import Optional, List
import uuid

class UserBase(SQLModel):
    email: str = Field(unique=True, nullable=False)

class User(UserBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    hashed_password: str = Field(nullable=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = Field(default=True)
    
    # Relationship to tasks
    tasks: List["Task"] = Relationship(back_populates="user")

class TaskBase(SQLModel):
    title: str = Field(nullable=False)
    description: Optional[str] = Field(default=None)
    completed: bool = Field(default=False)
    user_id: uuid.UUID = Field(foreign_key="user.id")

class Task(TaskBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # Relationship to user
    user: User = Relationship(back_populates="tasks")
```

### Indexes
- Index on User.email for efficient authentication lookups
- Index on Task.user_id for efficient user-specific queries
- Index on Task.completed for efficient filtering of completed/incomplete tasks

### Constraints
- Foreign key constraint ensuring Task.user_id references a valid User.id
- Not-null constraints on required fields
- Unique constraint on User.email