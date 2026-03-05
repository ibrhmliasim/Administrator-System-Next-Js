// components\users\ui\SearchPanel.tsx

import { useEffect, useState } from 'react';

import type { UserSearchParams } from '@/types/users/userDomainTypes';
import type { SearchPanelProps } from '@/types/users/userComponentTypes';

import { SEARCH_PANEL_GENDER } from '@/utils/constants/genders';

export function SearchPanel({ defaultValues, onSearch }: SearchPanelProps) {
    // フォーム状態管理
    const [form, setForm] = useState<Required<UserSearchParams>>(defaultValues);

    // デフォルト値が変更された場合にフォームを更新
    useEffect(() => {
      setForm(defaultValues);
    }, [defaultValues]);

    // フォーム入力変更ハンドラ
    const onChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
      const { name, value } = e.target;
      setForm(prev => ({ ...prev, [name]: value }));
    };

    // フォーム送信ハンドラ
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSearch(form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <fieldset className="space-y-8 ">
                <legend className="font-semibold text-gray-700 mb-2">
                    検索パラメータ
                </legend>

                {/* グループ１ */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* ログインID */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <label htmlFor="login_id" className="text-gray-700 font-medium lg:w-22 lg:shrink-0 sm:w-52 sm:shrink-0">
                            ログインID:
                        </label>
                        <input type="text" name="login_id" id="login_id" value={form.login_id} onChange={onChange} className="border border-gray-300 rounded-lg px-3 py-2 grow focus:ring-2 focus:ring-blue-400"/>
                    </div>

                    {/* 氏名 */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <label htmlFor="full_name" className="text-gray-700 font-medium lg:w-16 shrink-0 sm:w-52 sm:shrink-0">
                            氏名:
                        </label>
                        <input type="text" name="full_name" id="full_name" value={form.full_name} onChange={onChange} className="border border-gray-300 rounded-lg px-3 py-2 grow focus:ring-2 focus:ring-blue-400"/>
                    </div>

                    {/* 生年月日 */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <label htmlFor="birthday" className="text-gray-700 font-medium lg:w-22 shrink-0 sm:w-52 sm:shrink-0">
                            生年月日:
                        </label>
                        <input type="text" name="birthday" id="birthday" value={form.birthday} onChange={onChange} placeholder="例: 1990/12/02" className="border border-gray-300 rounded-lg px-3 py-2 grow focus:ring-2 focus:ring-blue-400"/>
                    </div>
                </div>

                {/* グループ２ */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 性別 */}
                    <div className="md:flex lg:flex items-center sm:items-center gap-2 lg:gap-11">
                        <span className="text-gray-700 font-medium lg:w-16 shrink-0 sm:w-52 sm:shrink-0">
                            性別:
                        </span>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                            <div className="w-full max-w-md">
                                <div className="flex flex-row justify-start gap-5 py-1">
                                {SEARCH_PANEL_GENDER.map(({ value: val, label: lab }) => (
                                    <label
                                    key={val}
                                    className="flex items-center text-gray-700 cursor-pointer font-medium hover:text-blue-600 transition-colors"
                                    >
                                    <input
                                        type="radio"
                                        name="gender"
                                        value={val}
                                        checked={String(form.gender) === val}
                                        onChange={onChange}
                                        className="mr-2 accent-blue-600 w-4 h-4"
                                    />
                                    {lab}
                                    </label>
                                ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 所属 */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <label htmlFor="belongs_name" className="text-gray-700 font-medium lg:w-16 shrink-0 sm:w-52 sm:shrink-0">
                        所属:
                        </label>
                        <input type="text" name="belongs_name" id="belongs_name" value={form.belongs_name} onChange={onChange} className="border border-gray-300 rounded-lg px-3 py-2 grow focus:ring-2 focus:ring-blue-400"/>
                    </div>
                </div>

                {/* 検索ボタン */}
                <div className="flex justify-center pt-4">
                    <button type="submit" className="btn bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium cursor-pointer">
                        検索
                    </button>
                </div>
            </fieldset>
        </form>
    );
}
