'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function SortSelect({ currentSort }: { currentSort?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    const val = e.target.value;
    if (val === 'default') {
      params.delete('sort');
    } else {
      params.set('sort', val);
    }
    params.delete('page');
    const query = params.toString();
    router.push(query ? `/?${query}#detayli-filtre` : '/#detayli-filtre');
  };

  return (
    <select
      value={currentSort || 'default'}
      onChange={handleChange}
      className="bg-transparent font-label-sm text-label-sm font-bold text-on-surface focus:outline-none cursor-pointer"
    >
      <option value="default">Önerilen Prestij Sıralaması</option>
      <option value="price_desc">Fiyat: En Yüksekten Düşüğe</option>
      <option value="price_asc">Fiyat: En Düşükten Yükseğe</option>
      <option value="newest">İlan Tarihi: En Yeniler</option>
      <option value="area_desc">Metrekare (m²): En Büyük</option>
    </select>
  );
}
