import React from 'react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry, onDismiss }) => {
  return (
    <div className="error-message alert alert-danger" role="alert">
      <div className="d-flex justify-content-between align-items-center">
        <span>{message}</span>
        <div>
          {onRetry && (
            <button 
              className="btn btn-sm btn-outline-primary me-2" 
              onClick={onRetry}
            >
              Retry
            </button>
          )}
          {onDismiss && (
            <button 
              className="btn btn-sm btn-close" 
              onClick={onDismiss}
              aria-label="Close"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;