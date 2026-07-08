import React from 'react';
import { cn } from '@/lib/utils';

export const ProgressBar = ({ value, className, size = 'default' }: { value: number, className?: string, size?: 'sm' | 'default' | 'lg' }) => {
  return (
    <div className={cn("w-full bg-muted rounded-full overflow-hidden", 
        size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-4' : 'h-2.5',
        className
    )}>
      <div 
        className="h-full bg-primary transition-all duration-500 ease-out rounded-full" 
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
};


















