// components/users/ui/TablePanel.tsx

'use client';

import { API_BASE } from '@/utils/config/api';
import { Pagination } from '@/components/shared/Pagination';

import type { TablePanelProps } from '@/types/users/userComponentTypes';

export function TablePanel({
    users,
    queryString = '',
    pagination,
    onPageChange,
    onLimitChange,
    loading = false,
}: TablePanelProps) {
    
    const exportUrl = `${API_BASE}/api/users/export${queryString ? `?${queryString}` : ''}`;

    return (
        <div className="relative"> 
            {/* CSV出力ボタン */}
            <div className="flex justify-end mb-4">
                <a 
                    href={exportUrl} 
                    className="text-sm text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    CSV出力
                </a>
            </div>

            {/* ユーザーテーブル容器 */}
            <div className="flex flex-col border border-gray-300 rounded-lg bg-white relative">
                
                {/* --- LOADING OVERLAY --- */}
                {loading && users.length > 0 && (
                    <div className="absolute inset-0 z-30 bg-white/60 flex items-center justify-center backdrop-blur-[7px] transition-all">
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-blue-600 font-medium"></span>
                        </div>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto border-collapse">
                        <thead className="bg-gray-100 text-gray-700 uppercase text-md">
                            <tr>
                                <th className="p-4 text-center font-semibold border-b border-gray-300">ログインID</th>
                                <th className="p-4 text-center font-semibold border-b border-gray-300">氏名</th>
                                <th className="p-4 text-center font-semibold border-b border-gray-300">生年月日</th>
                                <th className="p-4 text-center font-semibold border-b border-gray-300">性別</th>
                                <th className="p-4 text-center font-semibold border-b border-gray-300">メールアドレス</th>
                                <th className="p-4 text-center font-semibold border-b border-gray-300">電話番号</th>
                            </tr>
                        </thead>

                        <tbody className="text-md divide-y divide-gray-300">
                            {users.length > 0 ? (
                                users.map(user => (
                                    <tr key={user.user_id} className="hover:bg-blue-50/30 transition-colors">
                                        <td className="p-4 text-center font-mono">
                                            <a href={`/users/${user.user_id}/edit`} className="text-blue-600 hover:text-blue-800 underline font-medium">
                                                {user.login_id || '---'}
                                            </a>
                                        </td>
                                        <td className="p-4 text-center whitespace-nowrap">{user.full_name}</td>
                                        <td className="p-4 text-center whitespace-nowrap">{user.birthday || '—'}</td>
                                        <td className="p-4 text-center">{user.gender || '—'}</td>
                                        <td className="p-4 text-center">{user.email}</td>
                                        <td className="p-4 text-center whitespace-nowrap">{user.tel}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-gray-600 italic">
                                        該当するレコードが見つかりません
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* ページネーション */}
                <div className="sticky bottom-0 w-full bg-white z-10 border-t border-gray-300">
                    <Pagination 
                    meta={pagination}
                    onPageChange={onPageChange}
                    onLimitChange={onLimitChange}
                    />
                </div>
            </div>
        </div>
    );
}