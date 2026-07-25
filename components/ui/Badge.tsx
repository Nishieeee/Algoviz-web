'use client';

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'muted';
  size?: 'sm' | 'md';
  pulse?: boolean;
  icon?: React.ReactNode;
}

export function Badge({
  children,
  variant = 'primary',
  size = 'sm',
  pulse = false,
  icon,
}: BadgeProps) {
  const variantStyles = {
    primary: 'bg-[var(--primary-glow)] text-[var(--primary)] border-[var(--primary)]',
    accent: 'bg-[var(--accent-glow)] text-[var(--accent)] border-[var(--accent)]',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/40',
    danger: 'bg-rose-500/15 text-rose-400 border-rose-500/40',
    muted: 'bg-[var(--surface-hover)] text-[var(--text-muted)] border-[var(--border)]',
  };

  const dotColors = {
    primary: 'bg-[var(--primary)]',
    accent: 'bg-[var(--accent)]',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    danger: 'bg-rose-400',
    muted: 'bg-[var(--text-muted)]',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs font-semibold',
    md: 'px-3.5 py-1 text-xs font-bold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${variantStyles[variant]} ${sizeStyles[size]} transition-all duration-200`}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColors[variant]}`}
          />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColors[variant]}`} />
        </span>
      )}
      {icon && <span className="w-3.5 h-3.5 flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
