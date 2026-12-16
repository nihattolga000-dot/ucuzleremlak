import React from 'react';
import Link from 'next/link';

interface PropertyItem {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  type: string;
  status: string;
  area: number;
  coverImage?: string | null;
}

interface RelatedPropertiesProps {
  properties: PropertyItem[];
}

export default function RelatedProperties({ properties }: RelatedPropertiesProps) {
  if (!properties || properties.length === 0) return null;

  return (
    <div className="mt-10 pt-8 border-t border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs uppercase font-bold text-[#0059ab] tracking-wider">Önerilen Portföy</span>
          <h3 className="text-xl font-bold text-gray-900 mt-0.5">Benzer İlanlar</h3>
        </div>
        <Link
          href="/#detayli-filtre"
          className="text-xs font-semibold text-[#0059ab] hover:underline flex items-center gap-1"
        >
          Tüm İlanları Gör
          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {properties.map((p) => {
          const sym = p.currency === 'TRY' ? 'TL' : p.currency === 'USD' ? '$' : '€';
          return (
            <Link
              key={p.id}
              href={`/properties/${p.id}`}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-[#0059ab] transition-all flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                {p.coverImage ? (
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <span className="material-symbols-outlined text-4xl">apartment</span>
                  </div>
                )}
                <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {p.status}
                </div>
                <div className="absolute top-2.5 right-2.5 bg-[#0059ab] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  {p.type}
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <div className="text-base font-bold text-[#0059ab] mb-1">
                    {p.price.toLocaleString('tr-TR')} {sym}
                  </div>
                  <h4 className="text-xs font-semibold text-gray-800 line-clamp-2 group-hover:text-[#0059ab] transition-colors leading-snug">
                    {p.title}
                  </h4>
                </div>

                <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span className="flex items-center gap-1 truncate max-w-[150px]">
                    <span className="material-symbols-outlined text-[13px] text-gray-400">location_on</span>
                    {p.location}
                  </span>
                  <span className="font-semibold text-gray-700">
                    {p.area} m²
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
