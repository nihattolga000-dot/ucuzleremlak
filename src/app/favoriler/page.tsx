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
  area: number;
  coverImage: string;
  propertyNo: string;
  titleStatus: string;
}

export default function FavoritesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const favs: string[] = JSON.parse(localStorage.getItem('ucuzler_favorites') || '[]');
      if (favs.length === 0) {
        setProperties([]);
        setLoading(false);
        return;
      }

      const res = await fetch('/api/properties/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: favs }),
      });
      const data = await res.json();
      setProperties(data.properties || []);
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
    window.addEventListener('favorites-updated', loadFavorites);
    return () => window.removeEventListener('favorites-updated', loadFavorites);
  }, []);

  const removeFavorite = (id: string) => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem('ucuzler_favorites') || '[]');
      const updated = favs.filter((x) => x !== id);
      localStorage.setItem('ucuzler_favorites', JSON.stringify(updated));
      setProperties((prev) => prev.filter((p) => p.id !== id));
      window.dispatchEvent(new Event('favorites-updated'));
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#131b2e] flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#b70011] text-[28px]">favorite</span>
              Favori İlanlarım
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Beğendiğiniz ve takip ettiğiniz gayrimenkul portföyleri
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#b70011] text-sm font-semibold text-slate-700 hover:text-[#b70011] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Tüm İlanlara Dön
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-white rounded-2xl border border-slate-200 animate-pulse" />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-[#b70011] flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-[32px]">favorite_border</span>
            </div>
            <h2 className="text-lg font-bold text-[#131b2e] mb-2">Henüz favori ilanınız yok</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
              İlan detay sayfalarındaki "Favorilerime Ekle" butonuna tıklayarak beğendiğiniz gayrimenkulleri burada toplayabilirsiniz.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#b70011] hover:bg-rose-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors"
            >
              İlanları Keşfet
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => {
              const currencySymbol =
                property.currency === 'TRY' ? 'TL' : property.currency === 'USD' ? '$' : '€';
              return (
                <div
                  key={property.id}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <Link href={`/properties/${property.id}`}>
                      {property.coverImage ? (
                        <img
                          src={property.coverImage}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <span className="material-symbols-outlined text-[40px]">image</span>
                        </div>
                      )}
                    </Link>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#b70011] text-white">
                      {property.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFavorite(property.id)}
                      title="Favorilerden Çıkar"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-rose-600 flex items-center justify-center shadow transition-transform hover:scale-110 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">favorite</span>
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-lg font-extrabold text-[#b70011] mb-1">
                        {property.price.toLocaleString('tr-TR')} {currencySymbol}
                      </div>
                      <Link
                        href={`/properties/${property.id}`}
                        className="font-bold text-[#131b2e] hover:text-[#b70011] transition-colors line-clamp-2 text-sm"
                      >
                        {property.title}
                      </Link>
                      <div className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-[#b70011]">location_on</span>
                        {property.location}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">{property.bedrooms || '—'}</span>
                      <span>{property.area > 0 ? `${property.area} m²` : '—'}</span>
                      <span className="text-emerald-700 font-medium truncate max-w-[110px]">
                        {property.titleStatus || property.type}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
