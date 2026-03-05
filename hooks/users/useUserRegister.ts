
// hooks/users/useUserRegister.ts 
// laravelの...Service.phpみたいな役割を想定している

import toast from 'react-hot-toast';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { confirmToast } from '@/components/shared/CustomToast';

import type { UserFormData } from '@/types/users/userDomainTypes';
import type { UserBelongData } from '@/types/users/userDomainTypes';

import { registerUser } from '@/utils/api/userApi'
import { normalizeErrors } from '@/utils/api/errorNormalizer';
import { PREFECTURES } from '@/utils/constants/prefectures';

const MAX_BELONGINGS = 10;

export function useUserRegister() {
    const router = useRouter();

    const [formData, setFormData] = useState<UserFormData>({
        login_id: '',
        password: '',
        user_surname: '',
        user_name: '',
        postal_cd: '',
        prefectures: '',
        city: '',
        address: '',
        other_address: '',
        birthday: '',
        gender: '',
        email: '',
        tel: '',
    });
    const [belongsData, setBelongsData] = useState<UserBelongData[]>([]);
    const [nextIndex, setNextIndex] = useState(0);
    const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 削除されていない所属情報のみを取得
    const visibleBelongs = belongsData.filter(b => !b._delete);

    // フォーム入力変更 
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        
        setFormData(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name]; 
                return newErrors;
            });
        }
    };

    // 所属インプットを追加
    const addBelong = () => {
        if (visibleBelongs.length >= MAX_BELONGINGS) {
        setErrors(prev => ({
            ...prev,
            submit: [`最大${MAX_BELONGINGS}個まで追加できます。`]
        }));
        return;
        }
        const newBelong: UserBelongData = {
            index: nextIndex,
            belongs_name: '',
            _delete: false,
            isNew: true,
        };
        setBelongsData([...belongsData, newBelong]);
        setNextIndex(prev => prev + 1);
    };

    // 所属インプットを削除
    const removeBelong = (index: number) => {
        setBelongsData(prev =>
            prev.map(belong => belong.index === index ? { ...belong, _delete: true } : belong)
        );
    };

    // 所属名変更ハンドラ
    const handleBelongChange = (index: number, field: keyof UserBelongData, value: string) => {
        setBelongsData(prev =>
            prev.map(belong =>
                belong.index === index
                ? { ...belong, [field]: value, error: undefined }
                : belong
            )
        );
        // 所属名変更時に該当エラーをクリア
        const errorKey = `t_user_belongs.${index}.${field}`;
        if (errors[errorKey]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[errorKey];
                return newErrors;
            });
        }
    };

    // フォーム送信
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});
        const confirmed = await confirmToast({
            title: '登録確認',
            description: '登録してもよろしいでしょうか?',
            confirmText: '登録',
            cancelText: 'キャンセル',
        });

        if (!confirmed) return;

        await new Promise((r) => setTimeout(r, 0));

        // サーバーに送信するデータオブジェクト
        const payload = {
            ...formData,
            t_user_belongs: belongsData
            .filter(b => !b._delete)
            .map(b => ({
                belongs_name: b.belongs_name,
            })),
        };

        try {
            const { response, data } = await registerUser(payload);
            if (!response.ok) {
                if (response.status === 422 && data.errors) {
                    setErrors(normalizeErrors(data.errors));
                    return;
                }
                throw new Error(data.message || 'Server error');
            }

            toast.success('ユーザー登録が完了しました。');

            setTimeout(() => {
                router.push('/users/search');
            }, 1000);

        } catch (err) {
            console.error('送信エラー:', err);
            toast.error('送信中にエラーが発生しました。');
            setErrors({ submit: ['送信中にエラーが発生しました。'] });
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        formData,
        handleInputChange,
        belongsData,    
        visibleBelongs,
        addBelong,
        removeBelong,
        handleBelongChange,
        errors,
        isSubmitting,
        MAX_BELONGINGS,
        PREFECTURES,
        handleSubmit,
    };
}
    