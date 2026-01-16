from sqlmodel import Session, select
from src.models.task import Task, TaskCreate, TaskUpdate
from src.models.user import User
from typing import List, Optional
import uuid


def create_task_for_user(task_data: TaskCreate, user_id: uuid.UUID, db_session: Session) -> Task:
    """
    Create a new task for a specific user
    """
    db_task = Task(
        title=task_data.title,
        description=task_data.description,
        user_id=user_id
    )
    db_session.add(db_task)
    db_session.commit()
    db_session.refresh(db_task)
    return db_task


def get_tasks_for_user(user_id: uuid.UUID, db_session: Session) -> List[Task]:
    """
    Get all tasks for a specific user
    """
    tasks = db_session.exec(select(Task).where(Task.user_id == user_id)).all()
    return tasks


def get_task_by_id_and_user(task_id: uuid.UUID, user_id: uuid.UUID, db_session: Session) -> Optional[Task]:
    """
    Get a specific task by its ID and user ID
    """
    task = db_session.exec(
        select(Task).where(Task.id == task_id, Task.user_id == user_id)
    ).first()
    return task


def verify_task_owner(task_id: uuid.UUID, user_id: uuid.UUID, db_session: Session) -> bool:
    """
    Verify that the given user is the owner of the task
    """
    task = db_session.exec(
        select(Task).where(Task.id == task_id, Task.user_id == user_id)
    ).first()
    return task is not None


def update_task_by_id(task_id: uuid.UUID, task_data: TaskUpdate, user_id: uuid.UUID, db_session: Session) -> Optional[Task]:
    """
    Update a specific task by its ID
    """
    task = get_task_by_id_and_user(task_id, user_id, db_session)
    if not task:
        return None
    
    # Update only the fields that are provided
    if task_data.title is not None:
        task.title = task_data.title
    if task_data.description is not None:
        task.description = task_data.description
    if task_data.completed is not None:
        task.completed = task_data.completed
    
    db_session.add(task)
    db_session.commit()
    db_session.refresh(task)
    return task


def delete_task_by_id(task_id: uuid.UUID, user_id: uuid.UUID, db_session: Session) -> bool:
    """
    Delete a specific task by its ID
    """
    task = get_task_by_id_and_user(task_id, user_id, db_session)
    if not task:
        return False
    
    db_session.delete(task)
    db_session.commit()
    return True


def toggle_task_completion(task_id: uuid.UUID, user_id: uuid.UUID, db_session: Session) -> Optional[Task]:
    """
    Toggle the completion status of a specific task
    """
    task = get_task_by_id_and_user(task_id, user_id, db_session)
    if not task:
        return None
    
    task.completed = not task.completed
    db_session.add(task)
    db_session.commit()
    db_session.refresh(task)
    return task