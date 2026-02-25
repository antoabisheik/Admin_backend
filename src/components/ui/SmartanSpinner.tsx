import React from 'react';

interface SmartanSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const SmartanSpinner: React.FC<SmartanSpinnerProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <div className={`inline-block ${className}`}>
      <svg
        className={`${sizeClasses[size]} text-primary`}
        viewBox="0 0 1000 1000"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Smartan Geometric 3D Ribbon "S" - Animated */}
        <g stroke="currentColor" strokeWidth="56" strokeLinecap="round" strokeLinejoin="round">
          {/* Top ribbon plane */}
          <path
            d="M 175 285 L 500 120 L 825 285 L 705 395 L 500 300 L 295 395 L 175 285"
            className="animate-[pulse_1.2s_ease-in-out_infinite]"
            style={{ animationDelay: '0s' }}
          />

          {/* Middle diagonal ribbon (front band) */}
          <path
            d="M 175 455 L 295 395 L 705 625 L 825 565 L 825 720 L 705 780 L 175 455"
            className="animate-[pulse_1.2s_ease-in-out_infinite]"
            style={{ animationDelay: '0.3s' }}
          />

          {/* Bottom ribbon plane */}
          <path
            d="M 175 715 L 500 885 L 825 715 L 705 605 L 500 705 L 295 605 L 175 715"
            className="animate-[pulse_1.2s_ease-in-out_infinite]"
            style={{ animationDelay: '0.6s' }}
          />
        </g>
      </svg>
    </div>
  );
};
