'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-gray-100 text-gray-700 hover:text-[#0059ab] border border-gray-200 shadow-sm text-xs font-semibold transition-all cursor-pointer active:scale-95"
      title="Önceki Sayfaya Dön"
    >
      <span className="material-symbols-outlined text-[16px] text-gray-500">arrow_back</span>
      <span>Geri Dön</span>
    </button>
  );
}
