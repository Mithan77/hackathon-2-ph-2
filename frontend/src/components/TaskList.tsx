'use client';

import { useState, useEffect } from 'react';
import { Task } from '../types/Task';
import { getTasks, deleteTask, toggleTaskCompletion } from '../services/apiClient';
import { jwtUtils } from '../utils/jwtUtils';

interface TaskListProps {
  userId?: string;
}

const TaskList: React.FC<TaskListProps> = ({ userId }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      setTasks(response.data);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching tasks:', err);
      setError(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTask(taskId);
      // Update the local state to remove the deleted task
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (err: any) {
      console.error('Error deleting task:', err);
      setError(err.message || 'Failed to delete task');
    }
  };

  const handleToggleCompletion = async (taskId: string) => {
    try {
      const response = await toggleTaskCompletion(taskId);
      // Update the local state with the toggled task
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...response.data } : task
      ));
    } catch (err: any) {
      console.error('Error toggling task completion:', err);
      setError(err.message || 'Failed to toggle task completion');
    }
  };

  if (loading) {
    return <div>Loading tasks...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="task-list">
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks found. Create your first task!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleCompletion(task.id)}
                  className="task-checkbox"
                />
                <div className="task-details">
                  <h3>{task.title}</h3>
                  {task.description && <p>{task.description}</p>}
                  <small>Created: {new Date(task.created_at).toLocaleString()}</small>
                </div>
              </div>
              <div className="task-actions">
                <button 
                  onClick={() => handleDeleteTask(task.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;