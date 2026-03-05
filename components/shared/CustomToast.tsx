
// components\shared\confirmToast.tsx

'use client';

import toast from 'react-hot-toast';
import { ConfirmToastOptions } from '@/types/shared/sharedTypes'

export function confirmToast({
  title,
  description,
  confirmText = 'OK',
  cancelText = 'Cancel',
}: ConfirmToastOptions): Promise<boolean> {
  return new Promise((resolve) => {
    toast.custom(
      (t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-md w-full bg-linear-to-br from-white to-gray-100 shadow-xl rounded-xl pointer-events-auto overflow-hidden border border-gray-200/50 backdrop-blur-sm`}
        >
          <div className="flex flex-col sm:flex-row">
            {/* Content */}
            <div className="flex-1 p-5">
              <p className="text-sm font-semibold text-gray-900 leading-6">
                {title}
              </p>
              {description && (
                <p className="mt-2 text-sm text-gray-900 leading-5">
                  {description}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 p-4 sm:p-5 sm:border-l sm:border-gray-200/50">
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(true);
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium cursor-pointer text-white bg-blue-600 hover:bg-blue-700 active:bg-indigo-800 transition-colors whitespace-nowrap"
              >
                {confirmText}
              </button>

              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(false);
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium cursor-pointer text-gray-700 bg-gray-300 hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                {cancelText}
              </button>
            </div>
          </div>
        </div>
      ),
      { duration: Infinity }
    );
  });
}
