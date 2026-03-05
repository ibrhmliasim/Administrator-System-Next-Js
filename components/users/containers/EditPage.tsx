// components\users\containers\EditPage.tsx

'use client';

import Link from 'next/link';

// コンポーネントインポート
import { FormFields } from '../ui/FormFields';
import { BelongFields } from '../ui/BelongsField';

// typeインポート
import type { EditPageProps } from '@/types/users/userComponentTypes'

// カスタムhookインポート
import { useUserEdit } from '@/hooks/users/useUserEdit';

export function EditPage({ userId }: EditPageProps) {
    const{
        formData,
        handleInputChange,  
        belongsData,
        addBelong,
        removeBelong,
        handleBelongChange,
        errors,
        isSubmitting,
        handleSubmit,
        handleDeleteUser,
        loading,
        MAX_BELONGINGS,
        PREFECTURES,
    } = useUserEdit(userId);

    // ロード中表示
    if (loading && !formData) {
        return (
            <div className="absolute inset-0 z-30 bg-white/90 flex items-center justify-center backdrop-blur-[1px] transition-all">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-blue-600 font-medium">読み込み中...</span>
                </div>
            </div>
        );
    }

    // データ取得失敗時表示
    if (!formData) {
        return <div className="text-center py-10 text-red-500">ユーザーが見つかりませんでした</div>;
    }

    return (
      <div className="space-y-8 users register content py-8 max-w-5xl mx-auto">
        <h2 className="text-2xl font-medium text-gray-700 mb-6 flex items-center gap-2">
          ユーザー編集
        </h2>

        <hr className="border-gray-500 my-6" />

        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200">
          <form onSubmit={handleSubmit}>
            <FormFields
              mode="edit"
              formData={formData}
              errors={errors}
              onChange={handleInputChange}
              prefectures={PREFECTURES}
            />

            <BelongFields
              belongsData={belongsData}
              errors={errors}
              isSubmitting={isSubmitting}
              maxBelongings={MAX_BELONGINGS}
              onAdd={addBelong}
              onRemove={removeBelong}
              onChange={handleBelongChange}
            />
            
            <div className="flex items-center justify-between mt-8 relative">
                <Link
                    href="/users/search" 
                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium shadow-md transition"
                >
                    戻る
                </Link>

              <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-2 rounded-lg font-medium shadow-lg cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '更新中' : '更新'}
                </button>
              </div>
            </div>
          </form>

          <div className="flex justify-end">
            <button onClick={handleDeleteUser} className="text-blue-600 hover:underline  bg-transparent pt-4 text-md font-normal shadow-none border-none cursor-pointer">
              このユーザーを削除する
            </button>
          </div>

        </div>
      </div>  
    );
}
