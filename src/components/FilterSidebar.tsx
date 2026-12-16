'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function FilterSidebar({ totalProperties }: { totalProperties: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [activeCurrency, setActiveCurrency] = useState(searchParams.get('currency') || 'TL');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [minArea, setMinArea] = useState(searchParams.get('minArea') || '');
  const [maxArea, setMaxArea] = useState(searchParams.get('maxArea') || '');
  const [selectedRooms, setSelectedRooms] = useState<string[]>(searchParams.get('bedrooms')?.split(',').filter(Boolean) || []);
  const [selectedAges, setSelectedAges] = useState<string[]>(searchParams.get('ages')?.split(',').filter(Boolean) || []);
  const [heating, setHeating] = useState<string[]>(searchParams.get('heating')?.split(',').filter(Boolean) || []);
  const [features, setFeatures] = useState<string[]>(searchParams.get('features')?.split(',').filter(Boolean) || []);
  const [titleStatus, setTitleStatus] = useState<string[]>(searchParams.get('titleStatus')?.split(',').filter(Boolean) || []);

  const toggleArrayItem = (item: string, state: string[], setState: (val: string[]) => void) => {
    setState(state.includes(item) ? state.filter(i => i !== item) : [...state, item]);
  };

  const toggleRoom = (room: string) => toggleArrayItem(room, selectedRooms, setSelectedRooms);
  const toggleAge = (age: string) => toggleArrayItem(age, selectedAges, setSelectedAges);
  const toggleHeating = (heat: string) => toggleArrayItem(heat, heating, setHeating);
  const toggleFeature = (feat: string) => toggleArrayItem(feat, features, setFeatures);
  const toggleTitleStatus = (status: string) => toggleArrayItem(status, titleStatus, setTitleStatus);

  const clearFilters = () => {
    setActiveCurrency('TL');
    setMinPrice('');
    setMaxPrice('');
    setMinArea('');
    setMaxArea('');
    setSelectedRooms([]);
    setSelectedAges([]);
    setHeating([]);
    setFeatures([]);
    setTitleStatus([]);
    
    // Yönlendirme
    const params = new URLSearchParams(searchParams.toString());
    params.delete('currency');
    params.delete('minPrice');
    params.delete('maxPrice');
    params.delete('minArea');
    params.delete('maxArea');
    params.delete('bedrooms');
    params.delete('ages');
    params.delete('heating');
    params.delete('features');
    params.delete('titleStatus');
    params.delete('page');
    router.push(`/?${params.toString()}#detayli-filtre`);
    router.refresh();
  };

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('page');
    
    if (activeCurrency !== 'TL') params.set('currency', activeCurrency); else params.delete('currency');
    if (minPrice) params.set('minPrice', minPrice); else params.delete('minPrice');
    if (maxPrice) params.set('maxPrice', maxPrice); else params.delete('maxPrice');
    if (minArea) params.set('minArea', minArea); else params.delete('minArea');
    if (maxArea) params.set('maxArea', maxArea); else params.delete('maxArea');
    
    if (selectedRooms.length > 0) params.set('bedrooms', selectedRooms.join(',')); else params.delete('bedrooms');
    if (selectedAges.length > 0) params.set('ages', selectedAges.join(',')); else params.delete('ages');
    if (heating.length > 0) params.set('heating', heating.join(',')); else params.delete('heating');
    if (features.length > 0) params.set('features', features.join(',')); else params.delete('features');
    if (titleStatus.length > 0) params.set('titleStatus', titleStatus.join(',')); else params.delete('titleStatus');
    
    router.push(`/?${params.toString()}#detayli-filtre`);
    router.refresh();
  };

  const activeFilterCount = (minPrice ? 1 : 0) + (maxPrice ? 1 : 0) + (minArea ? 1 : 0) + (maxArea ? 1 : 0) + selectedRooms.length + selectedAges.length + heating.length + features.length + titleStatus.length + (activeCurrency !== 'TL' ? 1 : 0);

  return (
    <aside className="w-full lg:w-80 shrink-0 bg-surface-container-lowest rounded-xl shadow-md p-space-lg flex flex-col gap-space-md">
      <div className="flex items-center justify-between pb-space-sm">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-primary text-headline-sm">tune</span>
          <span className="font-headline-sm text-headline-sm font-bold text-on-surface">Filtreler</span>
          <span className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm font-bold ${activeFilterCount > 0 ? 'bg-primary-fixed text-primary' : 'hidden'}`}>
            {activeFilterCount} Aktif
          </span>
        </div>
        <button type="button" onClick={clearFilters} className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors font-bold underline">Temizle</button>
      </div>

      <div className="flex items-center bg-surface-container-low p-1 rounded-lg">
        <button onClick={() => setActiveCurrency('TL')} className={`flex-1 py-1 rounded font-label-sm text-label-sm font-bold shadow-sm ${activeCurrency === 'TL' ? 'bg-surface-container-lowest text-on-surface' : 'text-secondary hover:text-on-surface'}`}>TL (₺)</button>
        <button onClick={() => setActiveCurrency('USD')} className={`flex-1 py-1 rounded font-label-sm text-label-sm font-semibold ${activeCurrency === 'USD' ? 'bg-surface-container-lowest text-on-surface' : 'text-secondary hover:text-on-surface'}`}>USD ($)</button>
        <button onClick={() => setActiveCurrency('EUR')} className={`flex-1 py-1 rounded font-label-sm text-label-sm font-semibold ${activeCurrency === 'EUR' ? 'bg-surface-container-lowest text-on-surface' : 'text-secondary hover:text-on-surface'}`}>EUR (€)</button>
      </div>

      <div className="flex flex-col gap-space-xs bg-surface-container-low/50 p-space-sm rounded-lg">
        <span className="font-label-md text-label-md font-bold text-on-surface flex items-center justify-between">
          Fiyat Skalası
          <span className="text-label-sm text-secondary font-normal">Limit Yok</span>
        </span>
        <div className="h-10 flex items-end gap-1 px-1 pt-2">
          <div className="flex-1 bg-surface-container-highest rounded-t h-2"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-3"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-6"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-10"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-8"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-5"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-2"></div>
        </div>
        <div className="grid grid-cols-2 gap-space-xs">
          <div className="bg-surface-container-lowest rounded p-space-xs">
            <span className="text-[10px] uppercase font-bold text-secondary block">Min (₺)</span>
            <input 
              className="w-full text-label-sm font-bold text-on-surface bg-transparent focus:outline-none" 
              type="number" 
              value={minPrice} 
              onChange={e => setMinPrice(e.target.value)} 
            />
          </div>
          <div className="bg-surface-container-lowest rounded p-space-xs">
            <span className="text-[10px] uppercase font-bold text-secondary block">Max (₺)</span>
            <input 
              className="w-full text-label-sm font-bold text-on-surface bg-transparent focus:outline-none" 
              type="number" 
              value={maxPrice} 
              onChange={e => setMaxPrice(e.target.value)} 
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Brüt Metrekare (m²)</span>
        <div className="grid grid-cols-2 gap-space-xs">
          <input 
            className="bg-surface-container-low px-space-sm py-1.5 rounded font-label-md text-label-md text-on-surface focus:outline-none" 
            placeholder="Min (180)" 
            type="number" 
            value={minArea} 
            onChange={e => setMinArea(e.target.value)} 
          />
          <input 
            className="bg-surface-container-low px-space-sm py-1.5 rounded font-label-md text-label-md text-on-surface focus:outline-none" 
            placeholder="Max (750)" 
            type="number" 
            value={maxArea} 
            onChange={e => setMaxArea(e.target.value)} 
          />
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Oda Sayısı</span>
        <div className="grid grid-cols-3 gap-1">
          {['1+1', '2+1', '3+1', '4+1', '5+1', '6+2 & Üstü'].map(room => (
            <button
              key={room}
              onClick={() => toggleRoom(room)}
              className={`py-1 text-center font-label-sm text-label-sm font-medium rounded ${selectedRooms.includes(room) ? 'bg-inverse-surface text-surface shadow-sm font-bold' : 'bg-surface-container-low text-secondary hover:bg-surface-container'}`}
            >
              {room} {selectedRooms.includes(room) && '✓'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Bina Yaşı & Kat Konumu</span>
        <div className="flex flex-wrap gap-1">
          {['Sıfır Bina (0)', '1-5 Yaş', 'Penthouse', 'Müstakil'].map(age => (
            <span
              key={age}
              onClick={() => toggleAge(age)}
              className={`px-space-sm py-1 rounded font-label-sm text-label-sm cursor-pointer transition-colors ${selectedAges.includes(age) ? 'bg-tertiary-fixed text-on-tertiary-fixed font-bold' : 'bg-surface-container-low text-on-surface hover:bg-surface-container'}`}
            >
              {age}
            </span>
          ))}
        </div>
      </div>

      {/* Rest of the filters are mostly standard checkboxes which are natively selectable */}
      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Isıtma Tipi</span>
        <div className="grid grid-cols-2 gap-1 text-on-surface-variant font-label-sm text-label-sm">
          {['Yerden Isıtma', 'VRF / Isı Pompası', 'Merkezi Pay Ölçer', 'Doğalgaz Kombi'].map(h => (
            <label key={h} className="flex items-center gap-1.5 cursor-pointer">
              <input 
                className="accent-primary rounded" 
                type="checkbox" 
                checked={heating.includes(h)} 
                onChange={() => toggleHeating(h)} 
              />
              <span>{h}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-space-xs bg-surface-container-low/40 p-space-sm rounded-lg">
        <span className="font-label-md text-label-md font-bold text-on-surface">Özel Donanımlar</span>
        <div className="space-y-1.5">
          {['Site / Tesis İçerisinde', 'Boğaz / Deniz Manzarası', 'Özel Yüzme Havuzu', 'Kapalı Garaj (2+ Araç)', 'Akıllı Ev & Otomasyon', 'Krediye Tam Uygun'].map(feat => (
            <label key={feat} className="flex items-center justify-between cursor-pointer py-0.5">
              <span className="font-label-sm text-label-sm text-on-surface">{feat}</span>
              <input 
                className="w-4 h-4 accent-primary rounded" 
                type="checkbox" 
                checked={features.includes(feat)} 
                onChange={() => toggleFeature(feat)} 
              />
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Tapu Statüsü</span>
        <div className="flex items-center gap-space-xs">
          {['Kat Mülkiyetli', 'Müstakil Parsel'].map(status => (
            <span 
              key={status}
              onClick={() => toggleTitleStatus(status)}
              className={`px-space-sm py-1 rounded font-label-sm text-label-sm cursor-pointer transition-colors ${titleStatus.includes(status) ? 'bg-primary-fixed text-primary font-bold' : 'bg-surface-container-low text-secondary'}`}
            >
              {status}
            </span>
          ))}
        </div>
      </div>
      <button 
        type="button"
        onClick={applyFilters}
        className="w-full py-space-sm bg-inverse-surface hover:bg-on-surface text-surface rounded-lg font-label-lg text-label-lg font-bold shadow-md transition-all flex items-center justify-center gap-space-xs mt-space-xs"
      >
        <span className="material-symbols-outlined text-label-lg text-tertiary-fixed">done_all</span>
        <span>Filtreleri Uygula ({totalProperties} İlan)</span>
      </button>

    </aside>
  );
}
