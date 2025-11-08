import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className }) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-4',
    lg: 'h-16 w-16 border-4',
  };

  return (
    <div
      className={`animate-spin rounded-full border-brand-500 border-t-transparent ${sizeClasses[size]} ${className}`}
      style={{ borderTopColor: 'transparent' }}
      role="status"
      aria-label="Loading"
    ></div>
  );
};

export default Spinner;
