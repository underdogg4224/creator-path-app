import React from 'react';
import type { NodeType } from '@/lib/types';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'info';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  outline?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  outline = false,
  className = '',
}) => {
  const baseClasses = 'badge';

  const variantClasses = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    accent: 'badge-accent',
    success: 'badge-success',
    warning: 'badge-warning',
    error: 'badge-error',
    info: 'badge-info',
  };

  const sizeClasses = {
    xs: 'badge-xs',
    sm: 'badge-sm',
    md: 'badge-md',
    lg: 'badge-lg',
  };

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    outline ? 'badge-outline' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
};

// Helper component for node type badges
export interface NodeTypeBadgeProps {
  type: NodeType;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export const NodeTypeBadge: React.FC<NodeTypeBadgeProps> = ({ type, size = 'sm' }) => {
  const variantMap: Record<NodeType, BadgeProps['variant']> = {
    milestone: 'primary',
    goal: 'success',
    insight: 'info',
    blocker: 'error',
    achievement: 'warning',
  };

  return (
    <Badge variant={variantMap[type]} size={size}>
      {type}
    </Badge>
  );
};
