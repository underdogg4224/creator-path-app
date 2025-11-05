import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  textareaSize?: 'xs' | 'sm' | 'md' | 'lg';
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, fullWidth = false, textareaSize = 'md', className = '', ...props }, ref) => {
    const sizeClasses = {
      xs: 'textarea-xs',
      sm: 'textarea-sm',
      md: 'textarea-md',
      lg: 'textarea-lg',
    };

    const textareaClasses = [
      'textarea textarea-bordered',
      sizeClasses[textareaSize],
      fullWidth ? 'w-full' : '',
      error ? 'textarea-error' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={`form-control ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label className="label">
            <span className="label-text">{label}</span>
          </label>
        )}
        <textarea ref={ref} className={textareaClasses} {...props} />
        {error && (
          <label className="label">
            <span className="label-text-alt text-error">{error}</span>
          </label>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
