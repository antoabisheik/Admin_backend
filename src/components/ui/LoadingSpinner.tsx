import React from 'react';
import { SmartanSpinner } from './SmartanSpinner';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  fullScreen = false,
}) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50">
        <SmartanSpinner size={size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'xl'} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <SmartanSpinner size={size} />
    </div>
  );
};
