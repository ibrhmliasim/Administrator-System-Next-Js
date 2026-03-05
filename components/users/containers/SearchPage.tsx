// components\users\containers\SearchPage.tsx

'use client';

// コンポーネントインポート
import { SearchPanel } from '@/components/users/ui/SearchPanel';
import { TablePanel } from '@/components/users/ui/TablePanel';

// 定数インポート
import { GENDER_OPTIONS } from '@/utils/constants/genders';

// カスタムhookインポート
import { useUserSearch } from '@/hooks/users/useUserSearch';

export function SearchPage() {
    const { 
        users, 
        meta, 
        loading, 
        page, 
        limit,
        searchParams, 
        handleSearch, 
        handlePageChange, 
        handleLimitChange 
    } = useUserSearch();

    return (
        <div className="relative" >
            <div className="flex items-center justify-between pt-4 mb-6">
                <h2 className="text-2xl font-medium">ユーザー検索</h2>
                <a
                    href="/users/register"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
                >
                新規登録
                </a>
            </div>

            <hr className="border-gray-400 my-6" />

            {/* --- LOADING OVERLAY --- */}
            {loading && users.length === 0 && (
                <div className="absolute inset-0 z-30 bg-white/90 flex items-center justify-center backdrop-blur-[15px] transition-all">
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-blue-600 font-medium">読み込み中...</span>
                    </div>
                </div>
            )}

            <div className="bg-white shadow p-6 rounded-xl border border-gray-300 mb-8">
                <SearchPanel
                    genders={GENDER_OPTIONS}
                    defaultValues={searchParams}
                    onSearch={handleSearch}
                />
            </div>

            <hr className="border-gray-400 pt-8" />

            <TablePanel
                users={users}
                pagination={{
                    current_page: meta?.current_page ?? page,
                    last_page: meta?.last_page ?? 1,
                    per_page: meta?.per_page ?? limit,
                    total: meta?.total ?? 0,
                }}
                onPageChange={handlePageChange}
                onLimitChange={handleLimitChange}
                loading={loading}
            />
        </div>
    );
}