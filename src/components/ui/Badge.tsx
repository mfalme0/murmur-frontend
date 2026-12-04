/**
 * Badge Component
 * Small status indicators and labels.
 */

import { type HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'accent' | 'muted' | 'success' | 'danger' | 'default';
  size?: 'sm' | 'md';
}

const variantClasses = {
  accent: 'badge-accent',
  muted: 'badge-muted',
  success: 'badge bg-green-900/30 text-green-400 border-green-500/20',
  danger: 'badge bg-red-900/30 text-red-400 border-red-500/20',
  default: 'badge bg-[var(--color-elevated)] text-[var(--color-text-secondary)] border-[var(--color-border)]',
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-xs',
};

export function Badge({ variant = 'default', size = 'md', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}