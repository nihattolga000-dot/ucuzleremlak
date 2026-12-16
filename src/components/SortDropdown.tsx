'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function SortDropdown() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get('sort') || '';

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if (val) {
      params.set('sort', val);
    } else {
      params.delete('sort');
    }
    params.delete('page');
    router.push(`/?${params.toString()}#detayli-filtre`);
  };

  return (
    <div className="flex items-center gap-1 bg-surface-container-low px-space-sm py-1.5 rounded-lg">
      <span className="material-symbols-outlined text-secondary text-label-md">sort</span>
      <select
        value={currentSort}
        onChange={handleChange}
        className="bg-transparent font-label-sm text-label-sm font-bold text-on-surface focus:outline-none cursor-pointer"
      >
        <option value="">Önerilen Prestij Sıralaması</option>
        <option value="price_desc">Fiyat: En Yüksekten Düşüğe</option>
        <option value="price_asc">Fiyat: En Düşükten Yükseğe</option>
        <option value="date_desc">İlan Tarihi: En Yeniler</option>
        <option value="area_desc">Metrekare (m²): En Büyük</option>
      </select>
    </div>
  );
}
