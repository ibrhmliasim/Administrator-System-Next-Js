
// types\shared\sharedTypes.ts

import { PaginationMeta } from '@/types/users/userApiTypes';

export type FieldErrorWrapperProps = {
  error?: string[];
  children: React.ReactNode;
  className?: string;
};

export type PaginationProps = {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
};

export type ConfirmToastOptions = {
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
};