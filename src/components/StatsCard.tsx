import React from 'react';
import { Card } from './ui/Card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  variant?: 'default' | 'gradient';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  trend,
  className,
  variant = 'default',
}) => {
  return (
    <Card
      variant={variant === 'gradient' ? 'gradient' : 'premium'}
      className={clsx('group relative overflow-hidden', className)}
    >
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <p className={clsx(
            'text-sm font-semibold uppercase tracking-wide',
            variant === 'gradient' ? 'text-white/90' : 'text-gray-600'
          )}>
            {title}
          </p>
          <p className={clsx(
            'text-4xl font-bold mt-3 mb-1',
            variant === 'gradient' ? 'text-white' : 'text-gray-900'
          )}>
            {value}
          </p>
          {trend && (
            <div className="flex items-center mt-3 pt-3 border-t border-gray-100">
              {trend.isPositive ? (
                <div className="flex items-center px-2 py-1 rounded-full bg-green-50">
                  <TrendingUp className="w-3.5 h-3.5 text-success mr-1" />
                  <span className="text-xs font-bold text-success">
                    +{Math.abs(trend.value)}%
                  </span>
                </div>
              ) : (
                <div className="flex items-center px-2 py-1 rounded-full bg-red-50">
                  <TrendingDown className="w-3.5 h-3.5 text-error mr-1" />
                  <span className="text-xs font-bold text-error">
                    {Math.abs(trend.value)}%
                  </span>
                </div>
              )}
              <span className="text-xs text-gray-500 ml-2">vs last month</span>
            </div>
          )}
        </div>
        <div className={clsx(
          'p-4 rounded-2xl relative',
          variant === 'gradient'
            ? 'bg-white/20 backdrop-blur-sm'
            : 'bg-gradient-primary shadow-glow'
        )}>
          <div className={variant === 'gradient' ? 'text-white' : 'text-white'}>
            {icon}
          </div>
        </div>
      </div>
    </Card>
  );
};
