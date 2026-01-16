import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskList from '../components/TaskList';

// Mock the API service
jest.mock('../services/apiClient', () => ({
  getTasks: jest.fn(() => Promise.resolve({ data: [] })),
  deleteTask: jest.fn(() => Promise.resolve()),
  toggleTaskCompletion: jest.fn(() => Promise.resolve()),
}));

describe('TaskList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<TaskList />);
    expect(screen.getByText('Your Tasks')).toBeInTheDocument();
  });

  it('shows loading state initially', () => {
    render(<TaskList />);
    expect(screen.getByText('Loading tasks...')).toBeInTheDocument();
  });

  it('shows empty state when no tasks exist', async () => {
    const { getTasks } = require('../services/apiClient');
    getTasks.mockResolvedValueOnce({ data: [] });

    render(<TaskList />);
    
    await waitFor(() => {
      expect(screen.getByText('No tasks found. Create your first task!')).toBeInTheDocument();
    });
  });
});