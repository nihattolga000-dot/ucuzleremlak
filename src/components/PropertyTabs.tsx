'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-gray-100 animate-pulse rounded-lg" />,
});

const RealEstateIndexChart = dynamic(() => import('./RealEstateIndexChart'), {
  ssr: false,
  loading: () => <div className="h-[500px] w-full bg-zinc-100 animate-pulse rounded-xl border border-zinc-200" />,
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
}

const INTERIOR_OPTIONS = ['ADSL', 'Ahşap Doğrama', 'Akıllı Ev', 'Alarm (Hırsız)', 'Alarm (Yangın)', 'Alaturka Tuvalet', 'Alüminyum Doğrama', 'Amerikan Kapı', 'Ankastre Fırın', 'Asansör', 'Balkon', 'Barbekü', 'Beyaz Eşya', 'Boyalı', 'Çelik Kapı', 'Duşakabin', 'Ebeveyn Banyosu', 'Giyinme Odası', 'Gömme Dolap', 'Görüntülü Diafon', 'Hilton Banyo', 'Isıcam', 'Kablo TV', 'Kiler', 'Klima', 'Laminat Zemin', 'Mutfak (Ankastre)', 'Mutfak Doğalgazı', 'Panel Kapı', 'Panjur', 'Parke Zemin', 'PVC Doğrama', 'Seramik Zemin', 'Spot Aydınlatma', 'Şömine', 'Teras', 'Vestiyer', 'Yerden Isıtma'];
const EXTERIOR_OPTIONS = ['24 Saat Güvenlik', 'Açık Yüzme Havuzu', 'Ahşap Doğrama', 'Asansör', 'Buhar Odası', 'Çocuk Oyun Parkı', 'Güvenlik', 'Hidrofor', 'Isı Yalıtımı', 'Jeneratör', 'Kablo TV', 'Kamera Sistemi', 'Kapalı Garaj', 'Kapalı Yüzme Havuzu', 'Kapıcı', 'Müstakil Havuzlu', 'Otopark', 'Oyun Parkı', 'Sauna', 'Ses Yalıtımı', 'Siding', 'Spor Alanı', 'Su Deposu', 'Tenis Kortu', 'Uydu', 'Yangın Merdiveni'];
const NEIGHBORHOOD_OPTIONS = ['Alışveriş Merkezi', 'Belediye', 'Cami', 'Cemevi', 'Denize Sıfır', 'Eczane', 'Eğlence Merkezi', 'Fuar', 'Hastane', 'İlkokul-Ortaokul', 'İtfaiye', 'Lise', 'Market', 'Park', 'Polis Merkezi', 'Sağlık Ocağı', 'Semt Pazarı', 'Spor Salonu', 'Şehir Merkezi', 'Üniversite'];
const TRANSPORTATION_OPTIONS = ['Avrasya Tüneli', 'Boğaziçi Köprüleri', 'Caddeye Yakın', 'Deniz Otobüsü', 'Dolmuş', 'E-5', 'Havaalanı', 'İskele', 'Marmaray', 'Metro', 'Metrobüs', 'Minibüs', 'Otobüs Durağı', 'Sahil', 'TEM', 'Tramvay'];

export default function PropertyTabs({ description, location, mapLocation, price, area, type, status, interiorFeatures, exteriorFeatures, neighborhoodFeatures, transportation }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('detay');

  const tabClass = (tab: Tab) =>
    tab === activeTab
      ? 'bg-[#ffcc00] border-t border-l border-r border-[#ffcc00] px-6 py-2.5 font-bold text-[#333] cursor-default'
      : 'bg-white border-t border-r border-[#ccc] px-6 py-2.5 text-[#0059ab] cursor-pointer hover:bg-gray-50';

  // Parse mapLocation "lat,lng"
  const mapLat = mapLocation ? parseFloat(mapLocation.split(',')[0]) : undefined;
  const mapLng = mapLocation ? parseFloat(mapLocation.split(',')[1]) : undefined;

  return (
    <div className="mt-10">
      {/* Tab Navigation */}
      <div className="flex border-b border-[#ccc] text-[13px]">
        <div className={tabClass('detay')} onClick={() => setActiveTab('detay')}>
          İlan Detayları
        </div>
        <div className={tabClass('konum')} onClick={() => setActiveTab('konum')}>
          Konumu ve Bölge Bilgisi
        </div>
        <div className={tabClass('endeks')} onClick={() => setActiveTab('endeks')}>
          Emlak Endeksi
        </div>
      </div>

      {/* Tab Content */}
      <div className="border-x border-b border-[#ccc] p-4 bg-white mb-10 shadow-sm">

        {/* İlan Detayları */}
        {activeTab === 'detay' && (
          <>
            {/* Açıklama */}
            <div className="mb-6">
              <div className="bg-[#f5f5f5] border border-[#e5e5e5] px-3 py-1.5 font-bold text-[#333] mb-4 flex justify-between items-center text-[13px] rounded-t-sm">
                Açıklama
              </div>
              <div className="px-2 text-sm text-[#333] leading-[1.8] whitespace-pre-line font-medium">
                {description || 'İlan sahibi açıklama belirtmemiş.'}
              </div>
            </div>

            {/* Özellikler */}
            {(interiorFeatures || exteriorFeatures || neighborhoodFeatures || transportation) && (
              <div>
                <div className="bg-[#f5f5f5] border border-[#e5e5e5] px-3 py-1.5 font-bold text-[#333] mb-4 flex justify-between items-center text-[13px] rounded-t-sm">
                  Özellikler
                </div>
                <div className="px-2 space-y-6">
                  
                  {interiorFeatures && (
                    <div>
                      <div className="text-[#00a9e0] font-bold text-xs mb-2 pl-2">İç Özellikler</div>
                      <div className="bg-[#fffbf0] border border-[#f0e6d2] p-5 grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4">
                        {INTERIOR_OPTIONS.map((label, i) => {
                          const checked = interiorFeatures.includes(label);
                          return (
                            <div key={i} className={`flex items-center gap-1.5 text-[12px] ${checked ? 'text-[#333] font-bold' : 'text-[#999]'}`}>
                              {checked ? <span className="text-[#009900] font-extrabold text-[12px]">✔</span> : <span className="w-[12px]" />}
                              <span>{label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {exteriorFeatures && (
                    <div>
                      <div className="text-[#00a9e0] font-bold text-xs mb-2 pl-2">Dış Özellikler</div>
                      <div className="bg-[#fffbf0] border border-[#f0e6d2] p-5 grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4">
                        {EXTERIOR_OPTIONS.map((label, i) => {
                          const checked = exteriorFeatures.includes(label);
                          return (
                            <div key={i} className={`flex items-center gap-1.5 text-[12px] ${checked ? 'text-[#333] font-bold' : 'text-[#999]'}`}>
                              {checked ? <span className="text-[#009900] font-extrabold text-[12px]">✔</span> : <span className="w-[12px]" />}
                              <span>{label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {(neighborhoodFeatures || transportation) && (
                    <div>
                      <div className="text-[#00a9e0] font-bold text-xs mb-2 pl-2">Muhit ve Ulaşım</div>
                      <div className="bg-[#fffbf0] border border-[#f0e6d2] p-5 grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4">
                        {[...NEIGHBORHOOD_OPTIONS, ...TRANSPORTATION_OPTIONS].map((label, i) => {
                          const checked = (neighborhoodFeatures?.includes(label) || transportation?.includes(label));
                          return (
                            <div key={i} className={`flex items-center gap-1.5 text-[12px] ${checked ? 'text-[#333] font-bold' : 'text-[#999]'}`}>
                              {checked ? <span className="text-[#009900] font-extrabold text-[12px]">✔</span> : <span className="w-[12px]" />}
                              <span>{label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}
          </>
        )}

        {/* Konumu ve Bölge Bilgisi */}
        {activeTab === 'konum' && (
          <div>
            <div className="text-sm text-[#555] mb-3">
              <span className="font-semibold text-[#333]">Konum:</span> {location}
            </div>
            <MapView
              lat={mapLat}
              lng={mapLng}
              searchQuery={!mapLat ? location : undefined}
            />
          </div>
        )}

        {/* Emlak Endeksi */}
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
