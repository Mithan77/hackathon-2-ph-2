from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import List
from src.database import get_session
from src.models.task import Task, TaskCreate, TaskUpdate, TaskRead
from fastapi import Request
from src.services.task_service import (
    create_task_for_user,
    get_tasks_for_user,
    get_task_by_id_and_user,
    update_task_by_id,
    delete_task_by_id,
    toggle_task_completion,
    verify_task_owner
)
import uuid

router = APIRouter()


@router.get("/", response_model=List[TaskRead])
def get_tasks(
    request: Request,
    db_session: Session = Depends(get_session)
):
    """
    Retrieve all tasks for the authenticated user
    """
    user_id = uuid.UUID(request.state.user_id)
    tasks = get_tasks_for_user(user_id, db_session)
    return tasks


@router.post("/", response_model=TaskRead)
def create_task(
    task_data: TaskCreate,
    request: Request,
    db_session: Session = Depends(get_session)
):
    """
    Create a new task for the authenticated user
    """
    user_id = uuid.UUID(request.state.user_id)
    db_task = create_task_for_user(task_data, user_id, db_session)
    return db_task


@router.get("/{task_id}", response_model=TaskRead)
def get_task(
    task_id: uuid.UUID,
    request: Request,
    db_session: Session = Depends(get_session)
):
    """
    Retrieve a specific task by ID
    """
    user_id = uuid.UUID(request.state.user_id)
    task = get_task_by_id_and_user(task_id, user_id, db_session)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    return task


@router.put("/{task_id}", response_model=TaskRead)
def update_task(
    task_id: uuid.UUID,
    task_data: TaskUpdate,
    request: Request,
    db_session: Session = Depends(get_session)
):
    """
    Update a specific task by ID
    """
    user_id = uuid.UUID(request.state.user_id)
    updated_task = update_task_by_id(task_id, task_data, user_id, db_session)
    if not updated_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    return updated_task


@router.delete("/{task_id}")
def delete_task(
    task_id: uuid.UUID,
    request: Request,
    db_session: Session = Depends(get_session)
):
    """
    Delete a specific task by ID
    """
    user_id = uuid.UUID(request.state.user_id)
    deleted = delete_task_by_id(task_id, user_id, db_session)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    return {"message": "Task deleted successfully"}


@router.patch("/{task_id}/toggle-complete", response_model=TaskRead)
def toggle_complete_task(
    task_id: uuid.UUID,
    request: Request,
    db_session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a specific task
    """
    user_id = uuid.UUID(request.state.user_id)
    task = toggle_task_completion(task_id, user_id, db_session)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    return task