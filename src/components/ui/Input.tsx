import { cn } from '@/lib/utils';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ className, label, ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
      <input
        className={cn(
          'w-full rounded-xl glass px-4 py-2.5 text-sm text-gray-200 placeholder:text-gray-500',
          'focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all',
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function Textarea({
  className,
  label,
  rows = 3,
  ...props
}: InputHTMLAttributes<HTMLTextAreaElement> & { label?: string; rows?: number }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
      <textarea
        className={cn(
          'w-full rounded-xl glass px-4 py-2.5 text-sm text-gray-200 placeholder:text-gray-500 resize-none',
          'focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all',
          className,
        )}
        rows={rows}
        {...props}
      />
    </div>
  );
}

export function Select({
  className,
  label,
  children,
  ...props
}: InputHTMLAttributes<HTMLSelectElement> & { label?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
      <select
        className={cn(
          'w-full rounded-xl glass px-4 py-2.5 text-sm text-gray-200',
          'focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all',
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}
