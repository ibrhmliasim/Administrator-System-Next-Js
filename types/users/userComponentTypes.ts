

// types\users\userComponentTypes.ts

import { PaginationMeta } from '@/types/users/userApiTypes';
import { UserFormData, UserBelongData, UserSearchParams, UserSearchTableRow } from '@/types/users/userDomainTypes';

// --- UI ---
export type EditPageProps = {
  userId: number;
}

export type SearchPanelProps = {
  genders: Record<string, string>;
  defaultValues: Required<UserSearchParams>;
  onSearch: (params: UserSearchParams) => void;
};

export type TablePanelProps = {
  users: UserSearchTableRow[];
  queryString?: string;
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  loading?: boolean;
};

export type FormFieldsProps = {
  mode: 'register' | 'edit';
  formData: UserFormData;
  errors: Record<string, string[] | undefined>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  prefectures: string[];
};

export type BelongFieldsProps = {
  belongsData: UserBelongData[];
  errors: Record<string, string[] | undefined>;
  isSubmitting: boolean;
  maxBelongings: number;
  onAdd: () => void;
  onRemove: (index: number) => void;
  onChange: (index: number, name: keyof UserBelongData, value: string) => void;
};

export type ConfirmToastOptions = {
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
};