
// hooks/users/useUserEdit.ts 
// laravelの...Service.phpみたいな役割を想定している

import toast from 'react-hot-toast';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { confirmToast } from '@/components/shared/CustomToast';

import type { UserFormData } from '@/types/users/userDomainTypes';
import type { UserBelongData } from '@/types/users/userDomainTypes';
import type { UserFormApiResponse } from '@/types/users/userApiTypes';

import { updateUser } from '@/utils/api/userApi'
import { API_BASE } from '@/utils/config/api';
import { PREFECTURES } from '@/utils/constants/prefectures';
import { normalizeErrors } from '@/utils/api/errorNormalizer';

const MAX_BELONGINGS = 10;

export function useUserEdit(userId: number) {
    const router = useRouter();

    const [formData, setFormData] = useState<UserFormData | null>(null);
    const [belongsData, setBelongsData] = useState<UserBelongData[]>([]);
    const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    // 初期データ取得
    useEffect(() => {
        const fetchUserData = async () => {
        try {
            const res = await fetch(
            `${API_BASE}/api/users/${userId}/editPage`
            );

            if (!res.ok) throw new Error('ユーザーデータの取得に失敗しました');

            const data: UserFormApiResponse = await res.json();

            setFormData({
            ...data.user,
            birthday: formatBirthday(data.user.birthday),
            gender: String(data.user.gender), 
            password: '',
            });

            const initialBelongs: UserBelongData[] = data.belongs.map(
            (b, idx) => ({
                index: idx,
                user_id: String(b.user_id ?? userId),
                seq_no: b.seq_no ?? '',
                belongs_name: b.belongs_name ?? '',
                _delete: false,
                isNew: false,
            })
            );

            setBelongsData(initialBelongs);
        } catch {
            setErrors({ submit: ['ユーザーデータの読み込みに失敗しました'] });
        } finally {
            setLoading(false);
        }
        };

        fetchUserData();
    }, [userId]);

    // フォーム入力変更
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        
        setFormData(prev => (prev ? { ...prev, [name]: value } : prev));

        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name]; 
                return newErrors;
            });
        }
    };

    // 日付フォーマット変換
    const formatBirthday = (value?: string) => {
        if (!value) return '';

        // "1971-07-02T00:00:00Z" 形式を "1971/07/02" に変換
        const datePart = value.split('T')[0]; // 1971-07-02

        return datePart.replace(/-/g, '/'); // 1971/07/02
    };

    // 所属操作
    const addBelong = () => {
        const visibleCount = belongsData.filter(b => !b._delete).length;
        if (visibleCount >= MAX_BELONGINGS) return;

        const newIndex =
        Math.max(-1, ...belongsData.map(b => b.index)) + 1;

        const newBelong: UserBelongData = {
            index: newIndex,
            user_id: String(userId),
            seq_no: '',
            belongs_name: '',
            _delete: false,
            isNew: true,
        };

        setBelongsData(prev => [...prev, newBelong]);
    };

    const handleBelongChange = (
        index: number,
        field: keyof UserBelongData,
        value: string
    ) => {
        setBelongsData(prev =>
        prev.map(b => b.index === index ? { ...b, [field]: value } : b)
        );
    };

    const removeBelong = (index: number) => {
        setBelongsData(prev => {
        const target = prev.find(b => b.index === index);
        if (!target) return prev;

        if (target.isNew) {
            return prev.filter(b => b.index !== index);
        }

        return prev.map(b => b.index === index ? { ...b, _delete: true } : b);
        });
    };

    // フォーム送信
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});
        if (!formData) return;

        const confirmed = await confirmToast({
            title: '更新確認',
            description: '更新してもよろしいでしょうか?',
            confirmText: '更新',
            cancelText: 'キャンセル',
        });

        if (!confirmed) return;
        
        await new Promise((r) => setTimeout(r, 0));
        setIsSubmitting(true);

        // サーバーに送信するデータオブジェクト
        const payload = {
            ...formData,
            t_user_belongs: belongsData.map(b => ({
            user_id: b.user_id ?? String(userId),
            seq_no: b.seq_no ?? '',
            belongs_name: b.belongs_name ?? '',
            _delete: b._delete ? '1' : '0',
            })),
        };

        try {
            const { response, data } = await updateUser(userId, payload);
            if (!response.ok) {
                if (response.status === 422 && data.errors) {
                    setErrors(normalizeErrors(data.errors));
                    return;
                }
                throw new Error(data.message || 'Server error');
            }

            toast.success('ユーザー更新が完了しました。');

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

    // ユーザー削除
    const handleDeleteUser = async () => {
        const confirmed = await confirmToast({
            title: '削除確認',
            description: '削除してもよろしいでしょうか？',
            confirmText: '削除',
            cancelText: 'キャンセル',
        });

        if (!confirmed) return;

        await new Promise((r) => setTimeout(r, 0));

        try {
            const res = await fetch(
                `${API_BASE}/api/users/${userId}`,
                { method: 'DELETE' }
            );

            const data = await res.json();

            if (!res.ok || data.status !== 'success') {
                alert(data.message ?? '削除に失敗しました');
                return;
            }

            router.push('/users/search?deleted=1');
        } catch {
            alert('通信エラーが発生しました');
        }
    };

    return {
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
    };

};