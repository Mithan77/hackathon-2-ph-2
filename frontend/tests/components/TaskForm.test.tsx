import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskForm from '../components/TaskForm';

// Mock the API service
jest.mock('../services/apiClient', () => ({
  createTask: jest.fn(() => Promise.resolve()),
  updateTask: jest.fn(() => Promise.resolve()),
}));

describe('TaskForm Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<TaskForm />);
    expect(screen.getByText('Create New Task')).toBeInTheDocument();
  });

  it('allows user to enter task details', () => {
    render(<TaskForm />);
    
    const titleInput = screen.getByLabelText('Title *');
    const descriptionInput = screen.getByLabelText('Description');
    
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });
    
    expect(titleInput).toHaveValue('Test Task');
    expect(descriptionInput).toHaveValue('Test Description');
  });

  it('submits task when form is submitted', async () => {
    const { createTask } = require('../services/apiClient');
    const mockSubmit = jest.fn();
    
    render(<TaskForm onSubmit={mockSubmit} />);
    
    const titleInput = screen.getByLabelText('Title *');
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    
    const submitButton = screen.getByText('Create Task');
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(createTask).toHaveBeenCalledWith({
        title: 'Test Task',
        description: ''
      });
      expect(mockSubmit).toHaveBeenCalled();
    });
  });
});