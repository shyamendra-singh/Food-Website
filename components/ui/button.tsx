import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost';
  size?: 'default' | 'lg' | 'sm';
}

const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  default: 'bg-brand text-white shadow-soft hover:bg-brand-light focus:ring-brand',
  secondary: 'bg-white text-brand border border-brand/15 hover:bg-brand/5 focus:ring-brand',
  outline: 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus:ring-brand',
  ghost: 'bg-transparent text-slate-900 hover:bg-slate-100 focus:ring-brand',
};

const sizeStyles: Record<NonNullable<ButtonProps['size']>, string> = {
  default: 'h-12 px-5 py-3 text-base font-semibold rounded-full',
  lg: 'h-14 px-6 py-4 text-lg font-semibold rounded-full',
  sm: 'h-10 px-4 py-2 text-sm font-medium rounded-full',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 transition duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';

export { Button };
