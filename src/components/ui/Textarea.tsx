/**
 * Textarea Component
 * Multi-line text input with label, error, and helper text.
 */

import { forwardRef, type TextareaHTMLAttributes, type ReactNode } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  showCharacterCount?: boolean;
  maxLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, showCharacterCount = false, maxLength, className = '', id, ...props }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).slice(2, 9)}`;
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;

    const currentLength = (props.value as string)?.length || 0;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          <textarea
            ref={ref}
            id={textareaId}
            className={`textarea ${error ? 'border-[var(--color-danger)]' : ''} ${className}`}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? errorId : helperText ? helperId : undefined}
            {...props}
          />
        </div>
        <div className="flex items-center justify-between mt-1.5">
          {error && (
            <p id={errorId} className="text-sm text-[var(--color-danger)]" role="alert">
              {error}
            </p>
          )}
          {!error && helperText && (
            <p id={helperId} className="text-sm text-[var(--color-text-muted)]">
              {helperText}
            </p>
          )}
          {showCharacterCount && maxLength && (
            <p className={`text-sm text-right ${currentLength > maxLength ? 'text-[var(--color-danger)]' : 'text-[var(--color-text-muted)]'}`}>
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';