'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

interface Property {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  status: string;
  type: string;
  bedrooms: string;
  bathrooms: number;
  area: number;
  netArea: number;
  floorNumber: string;
  totalFloors: string;
  buildingAge: string;
  heating: string;
  titleStatus: string;
  usageStatus: string;
  isCreditEligible: boolean;
  isExchangeable: boolean;
  coverImage: string;
  interiorFeatures: string;
}

export default function ComparePage() {
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/properties/favorites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids: [] }),
        });
        // Fetch all via a simple endpoint or fallback
        void res;
      } catch {
        // ignore
      }
    };
    void load();
  }, []);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/properties/compare');
        const data = await res.json();
        const list: Property[] = data.properties || [];
        setAllProperties(list);

        const saved = JSON.parse(localStorage.getItem('ucuzler_compare') || '[]');
        if (Array.isArray(saved) && saved.length > 0) {
          setSelectedIds(saved.slice(0, 3));
        } else if (list.length >= 2) {
          setSelectedIds([list[0].id, list[1].id]);
        } else if (list.length === 1) {
          setSelectedIds([list[0].id]);
        }
      } catch {
        setAllProperties([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const selectedProperties = selectedIds
    .map((id) => allProperties.find((p) => p.id === id))
    .filter(Boolean) as Property[];

  const handleSelectChange = (index: number, newId: string) => {
    const updated = [...selectedIds];
    updated[index] = newId;
    setSelectedIds(updated);
    localStorage.setItem('ucuzler_compare', JSON.stringify(updated));
  };

  const addSlot = () => {
    if (selectedIds.length < 3 && allProperties.length > selectedIds.length) {
      const next = allProperties.find((p) => !selectedIds.includes(p.id));
      if (next) {
        const updated = [...selectedIds, next.id];
        setSelectedIds(updated);
        localStorage.setItem('ucuzler_compare', JSON.stringify(updated));
      }
    }
  };

  const removeSlot = (index: number) => {
    const updated = selectedIds.filter((_, i) => i !== index);
    setSelectedIds(updated);
    localStorage.setItem('ucuzler_compare', JSON.stringify(updated));
  };

  const rows: { label: string; render: (p: Property) => string }[] = [
    {
      label: 'Fiyat',
      render: (p) =>
        `${p.price.toLocaleString('tr-TR')} ${
          p.currency === 'TRY' ? 'TL' : p.currency === 'USD' ? '$' : '€'
        }`,
    },
    { label: 'Durum', render: (p) => `${p.status} · ${p.type}` },
    { label: 'Konum', render: (p) => p.location },
    { label: 'Brüt / Net Alan', render: (p) => (p.netArea > 0 ? `${p.area} / ${p.netArea} m²` : `${p.area} m²`) },
    { label: 'Oda Sayısı', render: (p) => p.bedrooms || '—' },
    { label: 'Banyo', render: (p) => `${p.bathrooms || 1} Banyo` },
    { label: 'Bulunduğu Kat', render: (p) => p.floorNumber || '—' },
    { label: 'Bina Yaşı', render: (p) => p.buildingAge || '—' },
    { label: 'Isıtma', render: (p) => p.heating || '—' },
    { label: 'Tapu Durumu', render: (p) => p.titleStatus || 'Kat Mülkiyeti' },
    { label: 'Kullanım Durumu', render: (p) => p.usageStatus || '—' },
    { label: 'Krediye Uygun', render: (p) => (p.isCreditEligible ? 'Evet' : 'Hayır') },
    { label: 'Takas', render: (p) => (p.isExchangeable ? 'Evet' : 'Hayır') },
  ];

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#131b2e] flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#b70011] text-[28px]">compare_arrows</span>
              İlan Karşılaştırma
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              En fazla 3 ilanı yan yana koyup fiyat, metrekare, tapu ve tüm teknik özelliklerini karşılaştırın
            </p>
          </div>
          <div className="flex items-center gap-3">
            {selectedIds.length < 3 && allProperties.length > selectedIds.length && (
              <button
                type="button"
                onClick={addSlot}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#b70011] hover:bg-rose-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                İlan Ekle
              </button>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#b70011] text-sm font-semibold text-slate-700 hover:text-[#b70011] transition-colors"
            >
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="h-96 bg-white rounded-2xl border border-slate-200 animate-pulse" />
        ) : allProperties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-500">Karşılaştırılacak ilan bulunamadı.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70">
                  <th className="p-4 w-48 text-xs font-bold uppercase tracking-wider text-slate-500 align-top">
                    Özellik
                  </th>
                  {selectedProperties.map((p, idx) => (
                    <th key={p.id + idx} className="p-4 align-top min-w-[220px]">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <select
                            value={p.id}
                            onChange={(e) => handleSelectChange(idx, e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#b70011]"
                          >
                            {allProperties.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.title.slice(0, 38)}...
                              </option>
                            ))}
                          </select>
                          {selectedProperties.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeSlot(idx)}
                              className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                              title="Kaldır"
                            >
                              <span className="material-symbols-outlined text-[18px]">close</span>
                            </button>
                          )}
                        </div>
                        <Link href={`/properties/${p.id}`} className="block group">
                          {p.coverImage && (
                            <img
                              src={p.coverImage}
                              alt={p.title}
                              className="w-full h-36 object-cover rounded-xl mb-2 border border-slate-200"
                            />
                          )}
                          <div className="text-sm font-bold text-[#131b2e] group-hover:text-[#b70011] line-clamp-2">
                            {p.title}
                          </div>
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {rows.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/60">
                    <td className="p-4 font-semibold text-slate-500 text-xs">{row.label}</td>
                    {selectedProperties.map((p, idx) => (
                      <td key={p.id + idx} className="p-4 font-semibold text-[#131b2e]">
                        {row.render(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
