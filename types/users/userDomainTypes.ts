
// types/users/domain.ts

import { ApiFormRaw } from '@/types/users/userApiTypes';

// フォームの状態
export type UserFormData = Omit<ApiFormRaw, 'user_id' | 'gender'> & {
  gender: string;
};

export type UserBelongData = {
  index: number;
  user_id?: string;
  seq_no?: string;
  belongs_name: string;
  _delete?: boolean;
  isNew: boolean;
  error?: string;
};

export type UserSearchParams = {
  login_id?: string;
  full_name?: string;
  birthday?: string;
  gender?: string;
  belongs_name?: string;
};

export type UserSearchTableRow = {
  user_id: number;
  login_id: string;
  full_name: string;
  birthday: string;
  gender: string; 
  email?: string;
  tel?: string;
};