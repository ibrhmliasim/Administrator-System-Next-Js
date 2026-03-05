
// hooks/users/useUserSearch.ts 
// laravelの...Service.phpみたいな役割を想定している

import { useState, useEffect, useCallback, useRef } from 'react';

import type { PaginationMeta } from '@/types/users/userApiTypes';
import type { UserSearchParams, UserSearchTableRow } from '@/types/users/userDomainTypes';

import { searchUsers } from '@/utils/api/userApi';
import { mapApiUsersToSearchRows } from '@/utils/mappers/userSearchMapper';


export function useUserSearch() {
    // 古いクエリの結果を無視する(race conditions)
    const abortControllerRef = useRef<AbortController | null>(null);
    const [state, setState] = useState({
        searchParams: {
            login_id: '',
            full_name: '',
            birthday: '',
            gender: '',
            belongs_name: '',
        },
        page: 1,
        limit: 10,
    });
    const [users, setUsers] = useState<UserSearchTableRow[]>([]);
    const [meta, setMeta] = useState<PaginationMeta | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = useCallback(
        async (searchParams: UserSearchParams, page: number, limit: number) => {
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

                Object.entries(searchParams).forEach(([key, value]) => {
                    if (value !== undefined && value !== '') {
                    query.append(key, String(value));
                    }
                });

                const { response, data } = await searchUsers(
                    query,
                    controller.signal
                );

                if (!response.ok) {
                    throw new Error((data)?.message || `Error ${response.status}`);
                }

                if (!controller.signal.aborted) {
                    setUsers(mapApiUsersToSearchRows(data.data));
                    setMeta(data.meta);
                }
            } catch (err: unknown) { 
                if (err instanceof Error && err.name === 'AbortError') {
                    return; 
                }

                setError(err instanceof Error ? err.message : 'Unknown error');
                console.error(err);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        },
        []
    );

    useEffect(() => {
        fetchUsers(state.searchParams, state.page, state.limit);
        return () => abortControllerRef.current?.abort();
    }, [state.searchParams, state.page, state.limit, fetchUsers]);

    const handleSearch = (values: UserSearchParams) => {
        setState(prev => ({...prev, searchParams: values as Required<UserSearchParams>, page: 1,}));
    };

    const handlePageChange = (newPage: number) => {
        setState(prev => ({ ...prev, page: newPage }));
    };

    const handleLimitChange = (newLimit: number) => {
        setState(prev => ({ ...prev, limit: newLimit, page: 1 }));
    };

    return {
        searchParams: state.searchParams,
        users,
        meta,
        loading,
        error,
        page: state.page,
        limit: state.limit,
        handleSearch,
        handlePageChange,
        handleLimitChange,
    };
}