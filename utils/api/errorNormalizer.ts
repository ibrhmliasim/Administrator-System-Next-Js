// utils/api/errorNormalizer.ts

export type NormalizedErrors = Record<string, string[]>;


// errors(422) - サーバーから(Laravel)の生のエラー（配列または文字列）
// 正規化されたエラーを返します
export function normalizeErrors(errors: unknown): NormalizedErrors {
    if (!errors || typeof errors !== 'object') {
        return {};
    }

    const normalized: NormalizedErrors = {};
    
    Object.entries(errors).forEach(([key, value]) => {
        if (Array.isArray(value)) {
            normalized[key] = value.map(String);
        } else if (typeof value === 'string') {
            normalized[key] = [value];
        } else {
            normalized[key] = [String(value)];
        }
    });

    return normalized;
}