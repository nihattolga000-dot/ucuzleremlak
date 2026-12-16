'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import DeleteButton from '@/app/admin/DeleteButton';

interface PropertyRow {
  id: string;
  title: string;
  location: string;
  propertyNo: string;
  price: number;
  currency: string;
  status: string;
  listingStatus: string;
  titleStatus: string;
  bedrooms: string;
  area: number;
  coverImage: string;
  createdAt: string | Date;
}

const LISTING_STATUS_OPTIONS = ['Yayında', 'Satıldı', 'Kiralandı', 'Pasif'];

export default function AdminPropertyTable({ initialProperties }: { initialProperties: PropertyRow[] }) {
  const [properties, setProperties] = useState<PropertyRow[]>(initialProperties);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tümü');
  const [listingFilter, setListingFilter] = useState('Tümü');
  const [isPending, startTransition] = useTransition();

  const handleQuickStatusChange = (id: string, newStatus: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, listingStatus: newStatus } : p))
    );
    startTransition(async () => {
      const { updateListingStatus } = await import('@/app/actions/property');
      await updateListingStatus(id, newStatus);
    });
  };

  const filtered = properties.filter((p) => {
    const matchesSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.propertyNo.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'Tümü' || p.status === statusFilter;
    const matchesListing = listingFilter === 'Tümü' || (p.listingStatus || 'Yayında') === listingFilter;

    return matchesSearch && matchesStatus && matchesListing;
  });

  const getListingBadgeStyle = (ls: string) => {
    switch (ls) {
      case 'Satıldı':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Kiralandı':
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
      case 'Pasif':
        return 'bg-zinc-700/40 text-zinc-400 border-zinc-600/40';
      default:
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    }
  };

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-xl overflow-hidden">
      {/* Search & Filters Bar */}
      <div className="px-6 py-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <span className="material-symbols-outlined text-zinc-500 text-[18px] absolute left-3 top-1/2 -translate-y-1/2">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="İlan başlığı, konum veya ilan no ara..."
              className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-zinc-950 border border-zinc-700/80 rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
          >
            <option value="Tümü">Tüm Türler</option>
            <option value="Satılık">Satılık</option>
            <option value="Kiralık">Kiralık</option>
            <option value="Devren Satılık">Devren Satılık</option>
          </select>

          <select
            value={listingFilter}
            onChange={(e) => setListingFilter(e.target.value)}
            className="bg-zinc-950 border border-zinc-700/80 rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
          >
            <option value="Tümü">Tüm Yayın Durumları</option>
            {LISTING_STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-zinc-400 font-medium">
          {filtered.length} / {properties.length} ilan gösteriliyor
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="material-symbols-outlined text-zinc-600 text-[40px] mb-2">search_off</span>
          <p className="text-zinc-400 font-medium text-sm">Aramanıza uygun ilan bulunamadı</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-300">
            <thead className="bg-zinc-800/50 text-xs uppercase text-zinc-500 border-b border-white/10">
              <tr>
                <th className="px-6 py-3 font-medium">Görsel</th>
                <th className="px-6 py-3 font-medium">İlan & Detay</th>
                <th className="px-6 py-3 font-medium">Tapu Durumu</th>
                <th className="px-6 py-3 font-medium">Fiyat</th>
                <th className="px-6 py-3 font-medium">Yayın Durumu (Hızlı)</th>
                <th className="px-6 py-3 font-medium">Tarih</th>
                <th className="px-6 py-3 font-medium text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((property) => (
                <tr key={property.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="px-6 py-4">
                    {property.coverImage ? (
                      <img
                        src={property.coverImage}
                        alt={property.title}
                        className="w-16 h-12 object-cover rounded-lg border border-white/10"
                      />
                    ) : (
                      <div className="w-16 h-12 bg-zinc-800 rounded-lg border border-white/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-zinc-600 text-[20px]">image</span>
                      </div>
                    )}
                  </td>

                  <td className="px-6 py-4 max-w-xs">
                    <div className="font-medium text-white truncate" title={property.title}>
                      {property.title}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">location_on</span>
                      {property.location}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-1 flex items-center gap-2">
                      <span className="text-zinc-500">#{property.propertyNo}</span>
                      <span>·</span>
                      <span className="text-zinc-300 font-semibold">{property.bedrooms || '—'}</span>
                      <span>·</span>
                      <span className="text-zinc-300 font-semibold">
                        {property.area > 0 ? `${property.area} m²` : '—'}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border ${
                        (property.titleStatus || '').includes('Kooperatif')
                          ? 'bg-purple-500/10 text-purple-300 border-purple-500/20'
                          : (property.titleStatus || '').includes('Mülkiyet')
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                          : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {(property.titleStatus || '').includes('Kooperatif')
                          ? 'groups'
                          : (property.titleStatus || '').includes('Mülkiyet')
                          ? 'verified'
                          : 'description'}
                      </span>
                      {property.titleStatus || 'Belirtilmemiş'}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-semibold text-white whitespace-nowrap">
                    {property.price.toLocaleString('tr-TR')}
                    <span className="text-xs text-zinc-500 ml-1">{property.currency}</span>
                  </td>

                  <td className="px-6 py-4">
                    <select
                      disabled={isPending}
                      value={property.listingStatus || 'Yayında'}
                      onChange={(e) => handleQuickStatusChange(property.id, e.target.value)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer focus:outline-none ${getListingBadgeStyle(
                        property.listingStatus || 'Yayında'
                      )}`}
                    >
                      {LISTING_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-zinc-900 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-6 py-4 text-zinc-500 text-xs whitespace-nowrap">
                    {new Date(property.createdAt).toLocaleDateString('tr-TR', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/edit/${property.id}`}
                        className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-amber-400 transition-colors"
                        title="İlanı Düzenle"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </Link>
                      <Link
                        href={`/properties/${property.id}`}
                        target="_blank"
                        className="p-2 hover:bg-white/10 rounded-lg text-zinc-500 hover:text-white transition-colors"
                        title="Sitede Görüntüle"
                      >
                        <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                      </Link>
                      <DeleteButton id={property.id} title={property.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
