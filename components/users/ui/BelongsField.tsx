// components\users\ui\BelongsField.tsx

'use client';

import type { BelongFieldsProps } from '@/types/users/userComponentTypes';


// エラーメッセージ表示用ラッパーコンポーネント
import { FieldErrorWrapper } from '@/components/shared/FieldErrorWrapper';

export function BelongFields({ 
    belongsData, 
    errors, 
    isSubmitting, 
    maxBelongings, 
    onAdd, 
    onRemove, 
    onChange,
  }: BelongFieldsProps) {
      
    const visibleBelongs = belongsData.filter(b => !b._delete);
    const errorKey = (index: number) => `t_user_belongs.${index}.belongs_name`;
    const getBelongError = (key: string): string[] | undefined => {
        const err = errors[key];
        if (!err) return undefined;
        return Array.isArray(err) ? err : [err];
    };


    return (
        <div className="mt-2 space-y-6">
          {/* ヘッダー */}
          <div className="flex flex-wrap items-center font-medium border-gray-300 pt-4 gap-10">
            <div className="text-md text-gray-700 sm:w-52 sm:shrink-0">
              所属情報:
            </div>
            <button
              type="button"
              onClick={onAdd}
              disabled={isSubmitting || visibleBelongs.length >= maxBelongings}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow-md transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              + 所属を追加
            </button>
          </div>

          {/* リスト */}
          {visibleBelongs.length > 0 && (
            <div className="space-y-4 lg:pl-4 sm:ml-48 mt-4">
              {visibleBelongs.map((belong, displayIdx) => {
                const key = errorKey(belong.index);
                const errorMessages = getBelongError(key);

                return (
                  <div key={belong.index} className="flex items-center gap-4 animate-in slide-in-from-left-2 duration-200">
                    <div className="pt-2 font-semibold w-6 text-right text-gray-600">
                      {displayIdx + 1}.
                    </div>

                    <div className="flex flex-col grow max-w-md">
                      {!belong.isNew && (
                        <>
                          <input type="hidden" name={`t_user_belongs[${belong.index}][user_id]`} value={belong.user_id ?? ''} />
                          <input type="hidden" name={`t_user_belongs[${belong.index}][seq_no]`} value={belong.seq_no ?? ''} />
                        </>
                      )}

                      {/* テキスト */}
                      <FieldErrorWrapper error={errorMessages}>
                        <input
                          type="text"
                          value={belong.belongs_name}
                          onChange={(e) => onChange(belong.index, 'belongs_name', e.target.value)}
                          placeholder="所属名を入力"
                          disabled={isSubmitting}
                          aria-invalid={!!errorMessages}
                          className={`w-full px-4 py-2 border rounded-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition ${
                            errorMessages
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-400'
                          } disabled:bg-gray-100 disabled:cursor-not-allowed`}
                        />
                      </FieldErrorWrapper>
                    </div>

                    {/*　削除ボタン */}
                    <button
                      type="button"
                      onClick={() => onRemove(belong.index)}
                      disabled={isSubmitting}
                      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm transition-colors disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                    >
                      削除
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
    );
}