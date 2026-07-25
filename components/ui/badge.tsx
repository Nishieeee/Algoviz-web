'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--border-focus)]',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-[var(--primary-brand)] text-white shadow',
        secondary:
          'border-[var(--border-color)] bg-[var(--bg-panel-header)] text-[var(--text-secondary)]',
        destructive:
          'border-rose-500/30 bg-rose-500/10 text-rose-400',
        outline: 'text-[var(--text-primary)] border-[var(--border-color)]',
        success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-bold',
        keyword: 'border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--syntax-keyword)] font-bold',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
