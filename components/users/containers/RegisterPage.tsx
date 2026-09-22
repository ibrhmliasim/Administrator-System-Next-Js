// components\users\containers\RegisterPage.tsx

"use client";

import { useRouter, useSearchParams } from "next/navigation";

// コンポーネントインポート
import { FormFields } from "../ui/FormFields";
import { BelongFields } from "../ui/BelongsField";

// 定数インポート
import { PREFECTURES } from "@/utils/constants/prefectures";

// カスタムhookインポート
import { useUserRegister } from "@/hooks/users/useUserRegister";

export function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleBack = () => {
    const returnTo = searchParams.get("returnTo");

    if (returnTo?.startsWith("/users/search")) {
      router.push(returnTo);
      return;
    }

    router.push("/users/search");
  };
  const {
    formData,
    handleInputChange,
    belongsData,
    addBelong,
    removeBelong,
    handleBelongChange,
    errors,
    MAX_BELONGINGS,
    isSubmitting,
    handleSubmit,
  } = useUserRegister();

  return (
    <div className="space-y-8 users register content mx-auto py-8 max-w-5xl">
      <h2 className="flex text-2xl font-medium text-gray-700 mx-4 mb-6 items-center gap-2">
        新規ユーザー登録
      </h2>

      <hr className="border-gray-400 mx-4 my-6" />

      <div className="bg-white mx-4 p-4 rounded-xl shadow-md border border-gray-200">
        <form onSubmit={handleSubmit}>
          <FormFields
            mode="register"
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

          <hr className="border-gray-400 my-10" />

          {/* 送信ボタン */}
          <div className="flex items-center justify-between mt-8 relative">
            <button
              type="button"
              onClick={handleBack}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 cursor-pointer rounded-lg font-medium shadow-md transition"
            >
              戻る
            </button>

            <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-2 rounded-lg font-medium shadow-lg cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "登録中" : "登録"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
