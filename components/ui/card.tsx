import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-[28px] border border-white/80 bg-white p-5 shadow-soft backdrop-blur-sm', className)}>
      {children}
    </div>
  );
}
