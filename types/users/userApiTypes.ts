// types/users/userApiTypes.ts

export type ApiResult<T> = {
  response: Response;
  data: T;
};

export type ApiUserRaw = {
  user_id: number;
  login_id: string;
  user_name: string;
  user_surname: string;
  birthday: string;
  gender: 0 | 1 | 2;
  email?: string;
  tel?: string;
};

export type ApiFormRaw = ApiUserRaw & {
  password?: string;
  postal_cd: string;
  prefectures: string;
  city: string;
  address: string;
  other_address: string;
};

export type ApiBelong = {
  user_id?: string;
  seq_no?: string;
  belongs_name?: string;
};

export type PaginationMeta = {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
};

export type ApiUserSearchResponse = {
  data: ApiUserRaw[];
  meta: PaginationMeta;
  message?: string;
};

export type UserFormApiResponse = {
  user: ApiFormRaw;
  belongs: ApiBelong[];
};

export type LaravelErrorResponse = {
  message?: string;
  errors?: Record<string, string[]>;
};