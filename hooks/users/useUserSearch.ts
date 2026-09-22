"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { PaginationMeta } from "@/types/users/userApiTypes";
import type {
  UserSearchParams,
  UserSearchTableRow,
} from "@/types/users/userDomainTypes";

import { searchUsers } from "@/utils/api/userApi";
import { mapApiUsersToSearchRows } from "@/utils/mappers/userSearchMapper";
import { ALLOWED_LIMITS } from "@/utils/constants/paginationLimits";

const DEFAULT_LIMIT = ALLOWED_LIMITS[0];

export function useUserSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = useMemo(() => {
    const value = Number(searchParams.get("page") ?? "1");
    return Number.isInteger(value) && value > 0 ? value : 1;
  }, [searchParams]);

  const limit = useMemo(() => {
    const value = Number(searchParams.get("limit") ?? String(DEFAULT_LIMIT));
    return ALLOWED_LIMITS.includes(value as (typeof ALLOWED_LIMITS)[number])
      ? value
      : DEFAULT_LIMIT;
  }, [searchParams]);

  const searchValues = useMemo<Required<UserSearchParams>>(
    () => ({
      login_id: searchParams.get("login_id") ?? "",
      full_name: searchParams.get("full_name") ?? "",
      birthday: searchParams.get("birthday") ?? "",
      gender: searchParams.get("gender") ?? "",
      belongs_name: searchParams.get("belongs_name") ?? "",
    }),
    [searchParams],
  );

  const abortControllerRef = useRef<AbortController | null>(null);
  const [users, setUsers] = useState<UserSearchTableRow[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const query = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      Object.entries(searchValues).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          query.append(key, String(value));
        }
      });

      const { response, data } = await searchUsers(query, controller.signal);

      if (!response.ok) {
        throw new Error(data?.message || `Error ${response.status}`);
      }

      if (!controller.signal.aborted) {
        setUsers(mapApiUsersToSearchRows(data.data));
        setMeta(data.meta);
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;

      setError(err instanceof Error ? err.message : "Unknown error");
      console.error(err);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [page, limit, searchValues]);

  useEffect(() => {
    fetchUsers();
    return () => abortControllerRef.current?.abort();
  }, [fetchUsers]);

  const handleSearch = useCallback(
    (values: UserSearchParams) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(values).forEach(([key, value]) => {
        if (value && value !== "") {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });

      params.set("page", "1");
      params.set("limit", String(limit));

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams, limit],
  );

  const handlePageChange = useCallback(
    (newPage: number) => {
      if (!Number.isInteger(newPage) || newPage < 1) return;

      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(newPage));

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const handleLimitChange = useCallback(
    (newLimit: number) => {
      if (!ALLOWED_LIMITS.includes(newLimit as (typeof ALLOWED_LIMITS)[number]))
        return;

      const params = new URLSearchParams(searchParams.toString());
      params.set("limit", String(newLimit));
      params.set("page", "1");

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  return {
    searchParams: searchValues,
    queryString: searchParams.toString(),
    users,
    meta,
    loading,
    error,
    page,
    limit,
    handleSearch,
    handlePageChange,
    handleLimitChange,
  };
}
