// components\shared\FieldErrorWrapper.tsx
// カスタムUIソリューション

'use client';

import type { FieldErrorWrapperProps } from '@/types/users/userComponentTypes'

export function FieldErrorWrapper({ error, children, className = "w-full max-w-md" }: FieldErrorWrapperProps) {
  return (
    <div className={className}>
      {children}
      {error && error.length > 0 && (
        <p className="text-red-500 font-normal text-sm mt-1">
          {error[0]}
        </p>
      )}
    </div>
  );
}