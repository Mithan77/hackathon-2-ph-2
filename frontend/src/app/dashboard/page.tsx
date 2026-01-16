'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '../components/ProtectedRoute';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';

const DashboardPage: React.FC = () => {
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  const handleTaskSubmit = () => {
    // Trigger a refresh of the task list
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <ProtectedRoute>
      <div className="dashboard">
        <header>
          <h1>Task Dashboard</h1>
        </header>
        
        <main>
          <section className="task-creation">
            <TaskForm onSubmit={handleTaskSubmit} />
          </section>
          
          <section className="task-list-section">
            <TaskList key={refreshTrigger} />
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default DashboardPage;