// components/shared/Pagination.tsx
'use client';

import { usePagination } from '@/hooks/shared/usePagination';
import type { PaginationProps } from '@/types/shared/sharedTypes';

export function Pagination({ meta, onPageChange, onLimitChange }: PaginationProps) {
    const { current_page, last_page, total, per_page } = meta;
    
    const { 
        inputPage, 
        setInputPage, 
        firstItem, 
        lastItem, 
        handlePageSubmit 
    } = usePagination(meta, onPageChange);

    if (total === 0) return null;

    return (
        <div id="custom-pagination-footer" className="flex flex-col lg:flex-row lg:items-center lg:justify-end lg:pr-2 p-2 gap-2 border-t border-gray-200 bg-gray-50/50">
            
            {/* 情報と制限セクション */}
            <div className="flex justify-center lg:justify-start items-center text-sm font-medium text-gray-700 gap-0">
                <span id="total-records-info" className="whitespace-nowrap mx-2">
                    表示中 {firstItem}-{lastItem} / {total}件
                </span>
                
                <div className="flex items-center gap-1">
                    <label htmlFor="limit-select" className="mb-0 font-medium whitespace-nowrap border-l border-gray-300 px-2 text-gray-600">
                        表示する行数:
                    </label>
                    <select 
                        id="limit-select"
                        value={per_page} 
                        onChange={(e) => onLimitChange(Number(e.target.value))}
                        className="border border-gray-300 rounded-md px-2 py-1 shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none bg-white cursor-pointer transition-all"
                    >
                        {[10, 15, 20, 50, 100].map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* ナビゲーションとページ入力 */}
            <div className="flex flex-col md:flex-row items-center justify-center text-sm gap-2 lg:gap-4">
                
                <div className="flex justify-center lg:justify-start items-center font-medium text-gray-700 pr-4 lg:pr-2">
                    <label htmlFor="page-input" className="mb-0 font-medium whitespace-nowrap lg:border-l border-gray-300 pl-2 mr-2 text-gray-600">
                        ページ番号: 
                    </label>
                    <div className="flex items-center gap-1">
                        <input 
                            type="number" 
                            id="page-input"
                            value={inputPage}
                            onChange={(e) => setInputPage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handlePageSubmit()}
                            onBlur={handlePageSubmit}
                            min="1" 
                            max={last_page}
                            className="border border-gray-300 rounded-md px-2 py-1 w-16 text-center outline-none focus:ring-2 focus:ring-blue-400 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <span className="whitespace-nowrap pr-2 text-gray-500"> / {last_page}</span>
                    </div>
                </div>

                {/* ナビゲーションボタンセクション */}
                <div className="flex flex-row items-center gap-4">
                    <button 
                        disabled={current_page <= 1} 
                        onClick={() => onPageChange(current_page - 1)}
                        className={`px-5 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm 
                            ${current_page <= 1 
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-70' 
                                : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer active:transform active:scale-95'}`}
                    >
                        前へ
                    </button>

                    <button 
                        disabled={current_page >= last_page} 
                        onClick={() => onPageChange(current_page + 1)}
                        className={`px-5 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm 
                            ${current_page >= last_page 
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-70' 
                                : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer active:transform active:scale-95'}`}
                    >
                        次へ
                    </button>
                </div>
            </div>
        </div>
    );
}