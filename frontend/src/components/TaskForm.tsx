'use client';

import { useState } from 'react';
import { Task } from '../types/Task';
import { createTask, updateTask } from '../services/apiClient';

interface TaskFormProps {
  task?: Task | null; // Optional task for editing
  onSubmit?: () => void; // Callback to refresh tasks after submission
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit }) => {
  const [title, setTitle] = useState<string>(task?.title || '');
  const [description, setDescription] = useState<string>(task?.description || '');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (task) {
        // Update existing task
        await updateTask(task.id, { title, description });
      } else {
        // Create new task
        await createTask({ title, description });
      }

      // Reset form
      setTitle('');
      setDescription('');
      
      // Call the callback to refresh tasks
      if (onSubmit) {
        onSubmit();
      }
    } catch (err: any) {
      console.error('Error saving task:', err);
      setError(err.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-form-container">
      <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={loading}
            placeholder="Enter task title"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            placeholder="Enter task description (optional)"
            rows={3}
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;