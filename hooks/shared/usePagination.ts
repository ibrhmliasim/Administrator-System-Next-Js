// hooks/users/usePaginationLogic.ts
import { useState, useEffect } from 'react';
import type { PaginationMeta } from '@/types/users/userApiTypes';

export function usePagination (
    meta: PaginationMeta,
    onPageChange: (page: number) => void
) {
    const { current_page, last_page, total, per_page } = meta;

    const [inputPage, setInputPage] = useState<string>(current_page.toString());

    useEffect(() => {
        setInputPage(current_page.toString());
    }, [current_page]);

    const firstItem = total === 0 ? 0 : (current_page - 1) * per_page + 1;
    const lastItem = Math.min(current_page * per_page, total);

    const handlePageSubmit = () => {
        const val = parseInt(inputPage, 10);
        
        if (!isNaN(val) && val >= 1 && val <= last_page) {
            if (val !== current_page) {
                onPageChange(val);
            }
        } else {
            setInputPage(current_page.toString());
        }
    };

    return {
        inputPage,
        setInputPage,
        firstItem,
        lastItem,
        handlePageSubmit
    };
}