// utils/api/userApi.ts

import type { ApiUserSearchResponse, ApiResult } from '@/types/users/userApiTypes';
import type { LaravelErrorResponse } from '@/types/users/userApiTypes';

import { apiFetch } from './apiClient';
import { API_BASE } from '@/utils/config/api';


export async function searchUsers(
  query: URLSearchParams,
  signal?: AbortSignal
): Promise<ApiResult<ApiUserSearchResponse>> {
  return apiFetch<ApiUserSearchResponse>(
    `${API_BASE}/api/users/search?${query.toString()}`,
    {
      method: 'GET',
      signal,
    }
  );
}

export function registerUser(payload: unknown) {
    return apiFetch<LaravelErrorResponse>(
        `${API_BASE}/api/users/register`,
        {
        method: 'POST',
        body: JSON.stringify(payload),
        }
    );
}

export function updateUser(userId: string | number, payload: unknown) {
    return apiFetch<LaravelErrorResponse>(
        `${API_BASE}/api/users/${userId}/edit`,
        {
        method: 'PUT',
        body: JSON.stringify(payload),
        }
    );
}

