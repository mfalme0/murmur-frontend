/**
 * Avatar Component
 * User avatar with fallback initials.
 */

import { type HTMLAttributes, type ImgHTMLAttributes } from 'react';

interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
}

const sizeClasses = {
  sm: 'avatar-sm',
  md: 'avatar-md',
  lg: 'avatar-lg',
  xl: 'avatar-xl',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getColorFromName(name: string): string {
  const colors = [
    'bg-[var(--color-accent-muted)] text-[var(--color-accent)]',
    'bg-blue-900/30 text-blue-400',
    'bg-purple-900/30 text-purple-400',
    'bg-pink-900/30 text-pink-400',
    'bg-orange-900/30 text-orange-400',
    'bg-teal-900/30 text-teal-400',
    'bg-indigo-900/30 text-indigo-400',
    'bg-rose-900/30 text-rose-400',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function Avatar({ src, alt, name, size = 'md', shape = 'circle', className = '', ...props }: AvatarProps) {
  const shapeClass = shape === 'square' ? 'rounded-lg' : 'rounded-full';

  if (src) {
    return (
      <img
        src={src}
        alt={alt || name || 'Avatar'}
        className={`avatar ${sizeClasses[size]} ${shapeClass} ${className}`}
        {...props}
      />
    );
  }

  const initials = name ? getInitials(name) : '?';
  const bgClass = name ? getColorFromName(name) : 'bg-[var(--color-border)] text-[var(--color-text-muted)]';

  return (
    <div
      className={`avatar ${sizeClasses[size]} ${shapeClass} ${bgClass} ${className}`}
      aria-label={alt || name || 'Avatar'}
      {...props}
    >
      {initials}
    </div>
  );
}