
// components\users\ui\FormFields.tsx

'use client';

import { UserFormData } from '@/types/users/userDomainTypes';
import { FORM_FIELDS_GENDER } from '@/utils/constants/genders';

import type { FormFieldsProps } from '@/types/users/userComponentTypes';

// エラーメッセージ表示用ラッパーコンポーネント
import { FieldErrorWrapper } from '@/components/shared/FieldErrorWrapper';

export function FormFields({ formData, errors, onChange, prefectures }: FormFieldsProps) {
    
    // 入力フィールドの共通クラス
    const inputClass = (field: keyof UserFormData) => 
        `w-full px-4 py-2 border rounded-sm shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-blue-500 ${
            errors[field] ? 'border-red-500 bg-red-50' : 'border-gray-400'
        }`;

    return (
        <div className="space-y-8">
            {/* グループ　１ */}
            <div className="space-y-6 text-gray-700 text-md font-medium">
                
                {/* ログインID */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="login_id" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        ログインID (必須):
                    </label>
                    <FieldErrorWrapper error={errors.login_id}>
                        <input 
                            type="text" name="login_id" id="login_id"
                            value={formData.login_id || ''} 
                            onChange={onChange}
                            className={inputClass('login_id')}
                        />
                    </FieldErrorWrapper>
                </div>

                {/* パスワード */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="password" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        パスワード (必須):
                    </label>
                    <FieldErrorWrapper error={errors.password}>
                        <input 
                            type="password" name="password" id="password"
                            value={formData.password || ''} 
                            onChange={onChange}
                            className={inputClass('password')}
                        />
                    </FieldErrorWrapper>
                </div>

                {/* 氏名 (姓 + 名) */}
                <div className="flex flex-col sm:flex-row sm:gap-10 sm:items-start">
                    <div className="text-red-700 mb-2 sm:mb-0 sm:w-52 sm:shrink-0 pt-2">氏名 (必須):</div>
                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 grow max-w-md">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 grow">
                            <label htmlFor="user_surname" className="text-gray-700 mb-1 sm:mb-0 sm:shrink-0">姓:</label>
                            <FieldErrorWrapper error={errors.user_surname}>
                                <input 
                                    type="text" name="user_surname" id="user_surname"
                                    value={formData.user_surname || ''} onChange={onChange}
                                    className={inputClass('user_surname')}
                                />
                            </FieldErrorWrapper>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 grow">
                            <label htmlFor="user_name" className="text-gray-700 mb-1 sm:mb-0 sm:shrink-0">名:</label>
                            <FieldErrorWrapper error={errors.user_name}>
                                <input 
                                    type="text" name="user_name" id="user_name"
                                    value={formData.user_name || ''} onChange={onChange}
                                    className={inputClass('user_name')}
                                />
                            </FieldErrorWrapper>
                        </div>
                    </div>
                </div>
            </div>

            {/* グループ ２ */}
            <div className="space-y-6 text-gray-700 text-md font-medium">
                
                {/* 郵便番号 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="postal_cd" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        郵便番号 (必須):
                    </label>
                    <FieldErrorWrapper error={errors.postal_cd}>
                        <input 
                            type="text" name="postal_cd" id="postal_cd"
                            placeholder="例: 1000001 (ハイフン不要)"
                            value={formData.postal_cd || ''} onChange={onChange}
                            className={inputClass('postal_cd')}
                        />
                    </FieldErrorWrapper>
                </div>
                
                {/* 都道府県 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="prefectures" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        都道府県 (必須):
                    </label>
                    <FieldErrorWrapper error={errors.prefectures}>
                        <select 
                            name="prefectures" id="prefectures"
                            value={formData.prefectures}
                            onChange={onChange}
                            className={inputClass('prefectures')}
                        >
                            <option value="">選択してください</option>
                            {prefectures.map(pref => (
                                <option key={pref} value={pref}>{pref}</option>
                            ))}
                        </select>
                    </FieldErrorWrapper>
                </div>

                {/* 市区町村 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="city" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        市区町村 (必須):
                    </label>
                    <FieldErrorWrapper error={errors.city}>
                        <input 
                            type="text" name="city" id="city"
                            value={formData.city || ''} onChange={onChange}
                            className={inputClass('city')}
                        />
                    </FieldErrorWrapper>
                </div>

                {/* 番地 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="address" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        番地 (必須):
                    </label>
                    <FieldErrorWrapper error={errors.address}>
                        <input 
                            type="text" name="address" id="address"
                            value={formData.address || ''} onChange={onChange}
                            className={inputClass('address')}
                        />
                    </FieldErrorWrapper>
                </div>

                {/* 建造物名等 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="other_address" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        建造物名等 (必須):
                    </label>
                    <FieldErrorWrapper error={errors.other_address}>
                        <input 
                            type="text" name="other_address" id="other_address"
                            value={formData.other_address || ''} onChange={onChange}
                            className={inputClass('other_address')}
                        />
                    </FieldErrorWrapper>
                </div>

                {/* 生年月日 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="birthday" className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        生年月日:
                    </label>
                    <FieldErrorWrapper error={errors.birthday}>
                        <input 
                            type="text" name="birthday" id="birthday"
                            value={formData.birthday || ''} onChange={onChange}
                            className={inputClass('birthday')}
                        />
                    </FieldErrorWrapper>
                </div>

                {/* 性別 (Radio) */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <span className="text-red-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">性別 (必須):</span>
                    <div className="w-full max-w-md">
                        <div className="flex flex-row justify-start gap-6 py-1">
                            {FORM_FIELDS_GENDER.map(({ value: val, label: lab }) => (
                                <label
                                    key={val}
                                    className="flex items-center text-gray-700 cursor-pointer font-medium hover:text-blue-600 transition-colors"
                                >
                                <input
                                    type="radio"
                                    name="gender"
                                    value={val}
                                    checked={String(formData.gender) === val}
                                    onChange={onChange}
                                    className="mr-2 accent-blue-600 w-4 h-4"
                                />
                                {lab}
                                </label>
                            ))}
                        </div>
                        {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender[0]}</p>}
                    </div>
                </div>

                {/* メールアドレス */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="email" className="text-gray-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        メールアドレス:
                    </label>
                    <FieldErrorWrapper error={errors.email}>
                        <input 
                            type="email" name="email" id="email"
                            placeholder="example@mail.com"
                            value={formData.email || ''} onChange={onChange}
                            className={inputClass('email')}
                        />
                    </FieldErrorWrapper>
                </div>

                {/* 電話番号 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-10">
                    <label htmlFor="tel" className="text-gray-700 mb-1 sm:mb-0 sm:w-52 sm:shrink-0">
                        電話番号:
                    </label>
                    <FieldErrorWrapper error={errors.tel}>
                        <input 
                            type="tel" name="tel" id="tel"
                            placeholder="09012345678"
                            value={formData.tel || ''} onChange={onChange}
                            className={inputClass('tel')}
                        />
                    </FieldErrorWrapper>
                </div>
            </div>
        </div>
    );
}