'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-mono text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--border-focus)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer select-none',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--primary-brand)] text-white shadow hover:opacity-90 active:scale-[0.98]',
        destructive:
          'bg-rose-600 text-white shadow-sm hover:bg-rose-700 active:scale-[0.98]',
        outline:
          'border border-[var(--border-color)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-header)] text-[var(--text-primary)] hover:border-[var(--text-muted)]',
        secondary:
          'bg-[var(--bg-panel-header)] text-[var(--text-primary)] border border-[var(--border-color)] hover:bg-[var(--border-color)]',
        ghost:
          'text-[var(--text-secondary)] hover:bg-[var(--bg-panel-header)] hover:text-[var(--text-primary)]',
        link: 'text-[var(--primary-brand)] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-8 px-3 py-1.5',
        sm: 'h-7 rounded px-2.5 text-[11px]',
        lg: 'h-10 rounded-md px-5 text-sm',
        icon: 'h-8 w-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
