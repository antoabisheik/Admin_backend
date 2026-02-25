import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  helper?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, helper, icon, className, ...props }, ref) => {
    const resolvedHelperText = helperText || helper;
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
            {props.required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={clsx(
              'block w-full px-3 py-2 border rounded-md shadow-sm text-sm',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'disabled:bg-gray-100 disabled:cursor-not-allowed',
              icon ? 'pl-10' : 'pl-3',
              error
                ? 'border-error focus:ring-error'
                : 'border-gray-300',
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-sm text-error">{error}</p>
        )}
        {resolvedHelperText && !error && (
          <p className="mt-1 text-sm text-gray-500">{resolvedHelperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
