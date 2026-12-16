'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { kayseriData } from './LocationSelect';

const TAB_CONFIG: Record<string, { label: string; icon: string; types: string[] }> = {
  Konut: {
    label: 'Konut',
    icon: 'home',
    types: ['Tümü', 'Daire', 'Villa & Malikane', 'Rezidans', 'Müstakil Ev', 'Çiftlik Evi', 'Yalı', 'Köşk & Konak']
  },
  Isyeri: {
    label: 'İşyeri',
    icon: 'storefront',
    types: ['Tümü', 'Dükkan & Mağaza', 'Ofis & Büro', 'Plaza & İş Merkezi', 'Fabrika', 'Depo & Antrepo', 'Atölye']
  },
  Arsa: {
    label: 'Arsa',
    icon: 'landscape',
    types: ['Tümü', 'İmarlı Arsa', 'Tarla', 'Bağ & Bahçe', 'Sanayi Arsası', 'Turizm Arsası']
  },
  Bina: {
    label: 'Bina',
    icon: 'domain',
    types: ['Tümü', 'Komple Bina', 'Apartman', 'Plaza Binası', 'Ticari Bina']
  },
  Devremulk: {
    label: 'Devremülk',
    icon: 'beach_access',
    types: ['Tümü', 'Termal Devremülk', 'Yazlık Devremülk']
  },
  Turistik: {
    label: 'Turistik Tesis',
    icon: 'holiday_village',
    types: ['Tümü', 'Otel', 'Butik Otel', 'Tatil Köyü', 'Pansiyon', 'Apart Otel']
  }
};

const MODAL_TABS = [
  'Fiyat', 'm² (Brüt)', 'Oda Sayısı', 'Bina Yaşı', 'Isıtma', 
  'Banyo Sayısı', 'Mutfak', 'Takaslı', 'Cephe'
];

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search parameters state synced with URL
  const [status, setStatus] = useState(searchParams.get('status') || 'Satılık');
  const [activeTab, setActiveTab] = useState(searchParams.get('category') || 'Konut');
  const [propertyType, setPropertyType] = useState(searchParams.get('type') || 'Tümü');
  const [district, setDistrict] = useState(searchParams.get('district') || '');
  const [neighborhood, setNeighborhood] = useState(searchParams.get('neighborhood') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [currency, setCurrency] = useState(searchParams.get('currency') || 'TL');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') || searchParams.get('rooms') || '');

  // Modal extra filters state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState('Fiyat');
  const [modalHeating, setModalHeating] = useState<string[]>(
    searchParams.get('heating')?.split(',').filter(Boolean) || []
  );
  const [modalBathrooms, setModalBathrooms] = useState(searchParams.get('bathrooms') || '');
  const [modalKitchen, setModalKitchen] = useState(searchParams.get('kitchen') || '');
  const [modalMinArea, setModalMinArea] = useState(searchParams.get('minArea') || '');
  const [modalMaxArea, setModalMaxArea] = useState(searchParams.get('maxArea') || '');
  const [modalAges, setModalAges] = useState<string[]>(
    searchParams.get('ages')?.split(',').filter(Boolean) || []
  );
  const [modalExchange, setModalExchange] = useState(searchParams.get('isExchangeable') === 'true');
  const [modalFacade, setModalFacade] = useState<string[]>([]);

  // Sync state when URL search params change
  useEffect(() => {
    setStatus(searchParams.get('status') || 'Satılık');
    setActiveTab(searchParams.get('category') || 'Konut');
    setPropertyType(searchParams.get('type') || 'Tümü');
    setDistrict(searchParams.get('district') || '');
    setNeighborhood(searchParams.get('neighborhood') || '');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setCurrency(searchParams.get('currency') || 'TL');
    setBedrooms(searchParams.get('bedrooms') || searchParams.get('rooms') || '');
    setModalHeating(searchParams.get('heating')?.split(',').filter(Boolean) || []);
    setModalBathrooms(searchParams.get('bathrooms') || '');
    setModalKitchen(searchParams.get('kitchen') || '');
    setModalMinArea(searchParams.get('minArea') || '');
    setModalMaxArea(searchParams.get('maxArea') || '');
    setModalAges(searchParams.get('ages')?.split(',').filter(Boolean) || []);
  }, [searchParams]);

  const currentTabConfig = TAB_CONFIG[activeTab] || TAB_CONFIG['Konut'];
  const neighborhoods = district && kayseriData[district as keyof typeof kayseriData] 
    ? kayseriData[district as keyof typeof kayseriData] 
    : [];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setPropertyType('Tümü');
  };

  const handleDistrictChange = (val: string) => {
    setDistrict(val);
    setNeighborhood('');
  };

  const toggleModalItem = (item: string, list: string[], setList: (v: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(x => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();

    if (status) params.set('status', status);
    if (activeTab && activeTab !== 'Konut') params.set('category', activeTab);
    if (propertyType && propertyType !== 'Tümü') params.set('type', propertyType);
    if (district) params.set('district', district);
    if (neighborhood) params.set('neighborhood', neighborhood);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (currency && currency !== 'TL') params.set('currency', currency);
    if (bedrooms) params.set('bedrooms', bedrooms);

    // Modal filters
    if (modalMinArea) params.set('minArea', modalMinArea);
    if (modalMaxArea) params.set('maxArea', modalMaxArea);
    if (modalHeating.length > 0) params.set('heating', modalHeating.join(','));
    if (modalBathrooms) params.set('bathrooms', modalBathrooms);
    if (modalKitchen) params.set('kitchen', modalKitchen);
    if (modalAges.length > 0) params.set('ages', modalAges.join(','));

    setIsModalOpen(false);
    router.push(`/?${params.toString()}#detayli-filtre`);
  };

  const handleClearFilters = () => {
    setStatus('Satılık');
    setActiveTab('Konut');
    setPropertyType('Tümü');
    setDistrict('');
    setNeighborhood('');
    setMinPrice('');
    setMaxPrice('');
    setCurrency('TL');
    setBedrooms('');
    setModalHeating([]);
    setModalBathrooms('');
    setModalKitchen('');
    setModalMinArea('');
    setModalMaxArea('');
    setModalAges([]);
    setModalExchange(false);
    setModalFacade([]);
    router.push('/#detayli-filtre');
  };

  const handleMapSearch = () => {
    const el = document.getElementById('harita') || document.getElementById('detayli-filtre');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#detayli-filtre');
    }
  };

  const extraFilterCount = (modalMinArea ? 1 : 0) + (modalMaxArea ? 1 : 0) + modalHeating.length + (modalBathrooms ? 1 : 0) + (modalKitchen ? 1 : 0) + modalAges.length;
  const isAnyFilterActive = Boolean(district || neighborhood || minPrice || maxPrice || bedrooms || (propertyType && propertyType !== 'Tümü') || activeTab !== 'Konut' || extraFilterCount > 0);

  return (
    <div className="w-full max-w-[1000px] mx-auto mt-[-40px] relative z-10 font-sans shadow-2xl">
      {/* Category Tabs */}
      <div className="flex items-end flex-wrap">
        {Object.entries(TAB_CONFIG).map(([id, cfg]) => (
          <button
            type="button"
            key={id}
            onClick={() => handleTabChange(id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold transition-colors ${
              activeTab === id 
                ? 'bg-[#ffde00] text-black h-11 shadow-sm' 
                : 'bg-[#e5e5e5] text-[#555] hover:bg-[#d5d5d5] h-10 border-r border-white/50'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{cfg.icon}</span>
            {cfg.label}
          </button>
        ))}
      </div>
      
      {/* Search Content */}
      <div className="bg-[#f0f0f0] p-4 border-t-4 border-[#ffde00] rounded-b-sm rounded-tr-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            <select 
              value={status} 
              onChange={e => setStatus(e.target.value)}
              className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] font-medium cursor-pointer"
            >
              <option value="Satılık">Satılık</option>
              <option value="Kiralık">Kiralık</option>
            </select>

            <select 
              value={propertyType} 
              onChange={e => setPropertyType(e.target.value)}
              className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] font-medium cursor-pointer"
            >
              {currentTabConfig.types.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select 
              disabled
              className="col-span-1 bg-[#f9f9f9] border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#555] font-semibold cursor-not-allowed shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]"
            >
              <option value="Kayseri">Kayseri</option>
            </select>

            <select 
              value={district}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] font-medium cursor-pointer"
            >
              <option value="">İlçe Seçiniz</option>
              {Object.keys(kayseriData).map(d => <option key={d} value={d}>{d}</option>)}
            </select>

            <select 
              value={neighborhood} 
              onChange={e => setNeighborhood(e.target.value)}
              disabled={!district}
              className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] font-medium cursor-pointer disabled:bg-gray-100 disabled:text-gray-400"
            >
              <option value="">{district ? 'Mahalle Seçiniz' : 'Önce İlçe Seçin'}</option>
              {neighborhoods.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          
          {/* Row 2 */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <div className="flex items-center gap-1 w-full sm:w-[220px]">
              <input 
                type="number" 
                value={minPrice} 
                onChange={e => setMinPrice(e.target.value)}
                placeholder="Min TL" 
                className="w-1/2 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" 
              />
              <span className="text-[#666] text-xs">-</span>
              <input 
                type="number" 
                value={maxPrice} 
                onChange={e => setMaxPrice(e.target.value)}
                placeholder="Max TL" 
                className="w-1/2 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" 
              />
            </div>

            <select 
              value={currency} 
              onChange={e => setCurrency(e.target.value)}
              className="bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] w-[75px] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] cursor-pointer font-medium"
            >
              <option value="TL">TL</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>

            <select 
              value={bedrooms} 
              onChange={e => setBedrooms(e.target.value)}
              className="bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] w-[130px] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] cursor-pointer font-medium"
            >
              <option value="">Oda Sayısı</option>
              <option value="1+0">1+0</option>
              <option value="1+1">1+1</option>
              <option value="2+1">2+1</option>
              <option value="3+1">3+1</option>
              <option value="4+1">4+1</option>
              <option value="5+1">5+1</option>
              <option value="6+">6 ve üzeri</option>
            </select>
            
            <div className="flex-1 flex items-center justify-end gap-2 pl-2">
              <button 
                type="submit" 
                className="bg-[#428bca] hover:bg-[#3071a9] text-white font-bold px-8 py-1.5 rounded-sm text-[13px] transition-colors shadow-sm cursor-pointer"
              >
                Ara
              </button>
              <button 
                type="button" 
                onClick={handleMapSearch}
                className="bg-white hover:bg-[#e6e6e6] text-[#333] border border-[#ccc] font-bold px-4 py-1.5 rounded-sm text-[13px] transition-colors shadow-sm cursor-pointer"
              >
                Haritada Ara
              </button>
            </div>
          </div>
          
          {/* Row 3 - Ek Seçenekler & Temizleme */}
          <div className="pt-1 flex items-center justify-between text-[13px]">
            <button 
              type="button" 
              onClick={() => setIsModalOpen(true)} 
              className="text-[#428bca] hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Daha fazla seçenek göster</span>
              {extraFilterCount > 0 && (
                <span className="bg-[#428bca] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  +{extraFilterCount}
                </span>
              )}
            </button>

            {isAnyFilterActive && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-rose-600 hover:text-rose-700 font-semibold underline text-xs cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            )}
          </div>
        </form>
      </div>
      
      {/* Detaylı Filtre Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-[850px] max-w-full h-[580px] rounded shadow-2xl flex flex-col relative overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e5e5] bg-[#fafafa]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#428bca] text-[20px]">tune</span>
                <h2 className="text-[16px] font-bold text-[#333]">Detaylı Arama Seçenekleri</h2>
              </div>
              <button 
                type="button" 
                onClick={() => setIsModalOpen(false)} 
                className="text-[#999] hover:text-[#333] text-2xl leading-none cursor-pointer p-1"
              >
                &times;
              </button>
            </div>
            
            {/* Body */}
            <div className="flex-1 flex overflow-hidden">
              {/* Left Tabs */}
              <div className="w-[200px] border-r border-[#e5e5e5] bg-[#fdfdfd] overflow-y-auto">
                <ul className="text-[13px] font-medium text-[#428bca] pb-8">
                  {MODAL_TABS.map(tab => (
                    <li 
                      key={tab}
                      onClick={() => setActiveModalTab(tab)}
                      className={`px-4 py-2.5 cursor-pointer relative transition-colors ${
                        activeModalTab === tab 
                          ? 'bg-[#f0f4f9] font-bold text-[#205081] border-r-2 border-[#428bca]' 
                          : 'hover:bg-gray-100 text-[#444]'
                      }`}
                    >
                      {tab}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Right Content */}
              <div className="flex-1 p-6 bg-white overflow-y-auto">
                <div className="flex flex-col gap-4">
                  <span className="font-bold text-[15px] text-[#333] border-b pb-2">
                    {activeModalTab} Kriterleri
                  </span>
                  
                  {activeModalTab === 'Fiyat' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          value={minPrice}
                          onChange={e => setMinPrice(e.target.value)}
                          placeholder="Min Fiyat" 
                          className="w-[140px] bg-white border border-[#ccc] rounded-sm px-3 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2]" 
                        />
                        <span className="text-[#999]">-</span>
                        <input 
                          type="number" 
                          value={maxPrice}
                          onChange={e => setMaxPrice(e.target.value)}
                          placeholder="Max Fiyat" 
                          className="w-[140px] bg-white border border-[#ccc] rounded-sm px-3 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2]" 
                        />
                        <select 
                          value={currency}
                          onChange={e => setCurrency(e.target.value)}
                          className="bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm w-[80px]"
                        >
                          <option value="TL">TL</option>
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {activeModalTab === 'm² (Brüt)' && (
                    <div className="flex items-center gap-2">
                      <input 
                        type="number" 
                        value={modalMinArea}
                        onChange={e => setModalMinArea(e.target.value)}
                        placeholder="Min m²" 
                        className="w-[140px] bg-white border border-[#ccc] rounded-sm px-3 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2]" 
                      />
                      <span className="text-[#999]">-</span>
                      <input 
                        type="number" 
                        value={modalMaxArea}
                        onChange={e => setModalMaxArea(e.target.value)}
                        placeholder="Max m²" 
                        className="w-[140px] bg-white border border-[#ccc] rounded-sm px-3 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2]" 
                      />
                    </div>
                  )}

                  {activeModalTab === 'Oda Sayısı' && (
                    <div className="grid grid-cols-3 gap-3">
                      {['1+0', '1+1', '2+1', '3+1', '4+1', '5+1', '6+'].map(room => (
                        <label key={room} className="flex items-center gap-2 text-sm cursor-pointer p-2 rounded hover:bg-gray-50 border border-transparent hover:border-gray-200">
                          <input 
                            type="radio" 
                            name="modalRoom"
                            checked={bedrooms === room}
                            onChange={() => setBedrooms(room)}
                            className="accent-[#428bca]" 
                          />
                          <span className="font-medium text-zinc-700">{room}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Bina Yaşı' && (
                    <div className="grid grid-cols-2 gap-2">
                      {['Sıfır (0)', '1-5 Yıl', '6-10 Yıl', '11-15 Yıl', '16-20 Yıl', '21+ Yıl'].map(age => (
                        <label key={age} className="flex items-center gap-2 text-sm cursor-pointer p-2 rounded hover:bg-gray-50 border border-transparent hover:border-gray-200">
                          <input 
                            type="checkbox" 
                            checked={modalAges.includes(age)}
                            onChange={() => toggleModalItem(age, modalAges, setModalAges)}
                            className="accent-[#428bca]" 
                          />
                          <span className="font-medium text-zinc-700">{age}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Isıtma' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {[
                        'Merkezi (Doğalgaz)', 'Kombi (Doğalgaz)', 'Yerden Isıtma', 
                        'Klima', 'Soba', 'Güneş Enerjisi', 'Isı Pompası', 'Yok'
                      ].map(heat => (
                        <label key={heat} className="flex items-center gap-2 text-sm cursor-pointer p-1.5 rounded hover:bg-gray-50">
                          <input 
                            type="checkbox" 
                            checked={modalHeating.includes(heat)}
                            onChange={() => toggleModalItem(heat, modalHeating, setModalHeating)}
                            className="accent-[#428bca]" 
                          />
                          <span className="text-zinc-700 text-xs font-medium">{heat}</span>
                        </label>
                      ))}
                    </div>
                  )}
                  
                  {activeModalTab === 'Banyo Sayısı' && (
                    <div className="flex items-center gap-3">
                      {['1', '2', '3', '4+'].map(bath => (
                        <label key={bath} className="flex items-center gap-2 text-sm cursor-pointer px-3 py-2 border rounded hover:border-[#428bca]">
                          <input 
                            type="radio" 
                            name="modalBath"
                            checked={modalBathrooms === bath}
                            onChange={() => setModalBathrooms(bath)}
                            className="accent-[#428bca]" 
                          />
                          <span>{bath} Banyo</span>
                        </label>
                      ))}
                    </div>
                  )}
                  
                  {activeModalTab === 'Mutfak' && (
                    <div className="flex items-center gap-4">
                      {['Açık (Amerikan)', 'Kapalı', 'Ankastre'].map(k => (
                        <label key={k} className="flex items-center gap-2 text-sm cursor-pointer px-3 py-2 border rounded hover:border-[#428bca]">
                          <input 
                            type="radio" 
                            name="modalKitchen"
                            checked={modalKitchen === k}
                            onChange={() => setModalKitchen(k)}
                            className="accent-[#428bca]" 
                          />
                          <span>{k}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Takaslı' && (
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={modalExchange}
                        onChange={e => setModalExchange(e.target.checked)}
                        className="accent-[#428bca] w-4 h-4" 
                      />
                      <span className="font-medium text-zinc-800">Sadece takasa uygun ilanları göster</span>
                    </label>
                  )}

                  {activeModalTab === 'Cephe' && (
                    <div className="flex items-center gap-4">
                      {['Kuzey', 'Güney', 'Doğu', 'Batı'].map(c => (
                        <label key={c} className="flex items-center gap-2 text-sm cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={modalFacade.includes(c)}
                            onChange={() => toggleModalItem(c, modalFacade, setModalFacade)}
                            className="accent-[#428bca]" 
                          />
                          <span>{c}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Footer */}
            <div className="border-t border-[#e5e5e5] px-6 py-3.5 flex items-center justify-between bg-[#fafafa]">
              <span className="text-[12px] text-[#888]">
                {extraFilterCount > 0 ? `${extraFilterCount} ek kriter seçildi` : 'İstediğiniz ek kriterleri seçebilirsiniz'}
              </span>
              <div className="flex items-center gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="text-[#666] hover:text-[#333] text-[13px] hover:underline cursor-pointer"
                >
                  Vazgeç
                </button>
                <button 
                  type="button" 
                  onClick={() => handleSubmit()}
                  className="bg-[#428bca] hover:bg-[#3071a9] text-white font-bold px-8 py-2 rounded-sm text-[13px] transition-colors shadow-sm cursor-pointer"
                >
                  Sonuçları Göster
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
