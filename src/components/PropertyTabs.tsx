'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import {
  INTERIOR_OPTIONS,
  EXTERIOR_OPTIONS,
  NEIGHBORHOOD_OPTIONS,
  TRANSPORTATION_OPTIONS,
  VIEW_OPTIONS,
  DISABLED_OPTIONS,
} from '@/components/admin/PropertyForm';

const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-slate-100 animate-pulse rounded-2xl" />,
});

const RealEstateIndexChart = dynamic(() => import('./RealEstateIndexChart'), {
  ssr: false,
  loading: () => <div className="h-[500px] w-full bg-slate-100 animate-pulse rounded-2xl border border-slate-200" />,
});

type Tab = 'detay' | 'konum' | 'endeks';

interface Props {
  description: string;
  location: string;
  mapLocation?: string | null;
  price: number;
  area: number;
  type: string;
  status: string;
  interiorFeatures?: string;
  exteriorFeatures?: string;
  neighborhoodFeatures?: string;
  transportation?: string;
  viewFeatures?: string;
  suitableForDisabled?: string;
}

export default function PropertyTabs({
  description,
  location,
  mapLocation,
  price,
  area,
  type,
  status,
  interiorFeatures,
  exteriorFeatures,
  neighborhoodFeatures,
  transportation,
  viewFeatures,
  suitableForDisabled,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('detay');

  const tabClass = (tab: Tab) =>
    tab === activeTab
      ? 'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#b70011] text-white shadow-md shadow-rose-900/15 transition-all cursor-default'
      : 'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:text-[#131b2e] hover:bg-slate-100 transition-all cursor-pointer';

  const mapLat = mapLocation ? parseFloat(mapLocation.split(',')[0]) : undefined;
  const mapLng = mapLocation ? parseFloat(mapLocation.split(',')[1]) : undefined;

  const FeatureGroup = ({
    title,
    icon,
    options,
    value,
  }: {
    title: string;
    icon: string;
    options: string[];
    value?: string;
  }) => {
    if (!value) return null;
    const selected = options.filter((opt) => value.includes(opt));
    if (selected.length === 0) return null;

    return (
      <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5">
        <div className="flex items-center gap-2 text-[#131b2e] font-bold text-sm mb-4">
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#b70011] flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">{icon}</span>
          </div>
          <span>{title}</span>
          <span className="ml-auto text-xs font-semibold text-slate-400 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
            {selected.length} Özellik
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {selected.map((label, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-2xs"
            >
              <span className="material-symbols-outlined text-[15px] text-emerald-600">check_circle</span>
              {label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-200/80 bg-slate-50/60">
        <button type="button" className={tabClass('detay')} onClick={() => setActiveTab('detay')}>
          <span className="material-symbols-outlined text-[18px]">description</span>
          İlan Açıklaması & Özellikler
        </button>
        <button type="button" className={tabClass('konum')} onClick={() => setActiveTab('konum')}>
          <span className="material-symbols-outlined text-[18px]">location_on</span>
          Konum & Harita
        </button>
        <button type="button" className={tabClass('endeks')} onClick={() => setActiveTab('endeks')}>
          <span className="material-symbols-outlined text-[18px]">monitoring</span>
          Bölge Emlak Endeksi
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6 sm:p-8">
        {activeTab === 'detay' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-[#131b2e] mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-[#b70011] rounded-full"></span>
                Gayrimenkul Açıklaması
              </h3>
              <div className="text-sm sm:text-base text-slate-700 leading-[1.85] whitespace-pre-line bg-slate-50/50 p-5 rounded-2xl border border-slate-100">
                {description || 'İlan sahibi açıklama belirtmemiş.'}
              </div>
            </div>

            {(interiorFeatures ||
              exteriorFeatures ||
              neighborhoodFeatures ||
              transportation ||
              viewFeatures ||
              suitableForDisabled) && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#131b2e] mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-[#b70011] rounded-full"></span>
                  Donanım ve Çevre Özellikleri
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <FeatureGroup title="İç Özellikler" icon="chair" options={INTERIOR_OPTIONS} value={interiorFeatures} />
                  <FeatureGroup title="Dış & Site Özellikleri" icon="pool" options={EXTERIOR_OPTIONS} value={exteriorFeatures} />
                  <FeatureGroup title="Muhit / Çevre Olanakları" icon="local_convenience_store" options={NEIGHBORHOOD_OPTIONS} value={neighborhoodFeatures} />
                  <FeatureGroup title="Ulaşım Olanakları" icon="tram" options={TRANSPORTATION_OPTIONS} value={transportation} />
                  <FeatureGroup title="Manzara" icon="panorama" options={VIEW_OPTIONS} value={viewFeatures} />
                  <FeatureGroup title="Engelliye & Yaşlıya Uygunluk" icon="accessible" options={DISABLED_OPTIONS} value={suitableForDisabled} />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'konum' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
              <span className="material-symbols-outlined text-[#b70011] text-[20px]">location_on</span>
              <span className="font-semibold text-[#131b2e]">Konum:</span>
              <span>{location}</span>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <MapView lat={mapLat} lng={mapLng} searchQuery={!mapLat ? location : undefined} />
            </div>
          </div>
        )}

        {activeTab === 'endeks' && (
          <RealEstateIndexChart
            location={location}
            price={price}
            area={area}
            type={type}
            status={status}
          />
        )}
      </div>
    </div>
  );
}
