import React from 'react';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  variant?: 'default' | 'glass' | 'premium' | 'gradient';
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'md',
  onClick,
  variant = 'default',
  hover = true,
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8',
  };

  const variantClasses = {
    default: 'bg-white rounded-xl border border-gray-100 shadow-soft',
    glass: 'glass-card rounded-2xl',
    premium: 'premium-card premium-card-gradient',
    gradient: 'bg-gradient-primary text-white rounded-2xl shadow-medium',
  };

  return (
    <div
      className={clsx(
        variantClasses[variant],
        paddingClasses[padding],
        hover && 'hover:shadow-medium transition-all duration-300',
        onClick && 'cursor-pointer hover:scale-[1.02]',
        'animate-fade-in',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
