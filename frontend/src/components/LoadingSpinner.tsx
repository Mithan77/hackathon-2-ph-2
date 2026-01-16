import React from 'react';
import { TailSpin } from 'react-loading';

interface LoadingSpinnerProps {
  size?: number;
  color?: string;
  loading?: boolean;
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 50,
  color = '#007acc',
  loading = true,
  className = '',
}) => {
  if (!loading) return null;

  return (
    <div className={`loading-spinner ${className}`} style={{ textAlign: 'center', padding: '20px' }}>
      <TailSpin
        height={size}
        width={size}
        color={color}
        ariaLabel="loading-spinner"
        visible={loading}
      />
    </div>
  );
};

export default LoadingSpinner;