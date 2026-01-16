import React from 'react';
import { PlusCircleIcon } from '@heroicons/react/24/outline';

interface EmptyStateProps {
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ 
  title, 
  message, 
  actionText, 
  onAction, 
  icon 
}) => {
  return (
    <div className="empty-state-container">
      <div className="empty-state-content">
        {icon ? (
          <div className="empty-state-icon">
            {icon}
          </div>
        ) : (
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        )}
        
        <h3 className="empty-state-title">{title}</h3>
        <p className="empty-state-message">{message}</p>
        
        {actionText && onAction && (
          <button 
            onClick={onAction}
            className="empty-state-action-btn"
          >
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;