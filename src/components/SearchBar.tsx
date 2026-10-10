'use client';

import { useState } from 'react';
import { kayseriData } from './LocationSelect';

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState('Konut');
  const [district, setDistrict] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState('Fiyat');
  
  const tabs = [
    { id: 'Konut', icon: 'home', label: 'Konut' },
    { id: 'Isyeri', icon: 'storefront', label: 'İşyeri' },
    { id: 'Arsa', icon: 'landscape', label: 'Arsa' },
    { id: 'Bina', icon: 'domain', label: 'Bina' },
    { id: 'Devremulk', icon: 'beach_access', label: 'Devremülk' },
    { id: 'Turistik', icon: 'holiday_village', label: 'Turistik Tesis' }
  ];

  const modalTabs = [
    'Fiyat', 'm² (Brüt)', 'm² (Net)', 'Açık Alan m²', 'Oda Sayısı', 
    'Bina Yaşı', 'Kat Sayısı', 'Bulunduğu Kat', 'Ara Kat', 'Isıtma', 
    'Banyo Sayısı', 'Mutfak', 'Takaslı', 'İlan Tarihi', 'Fotoğraf, Video',
    'Harita', 'Cephe', 'İç Özellikler', 'Dış Özellikler', 'Muhit',
    'Ulaşım', 'Manzara', 'Konut Tipi', 'Engelliye ve Yaşlıya Uygun'
  ];

  const neighborhoods = district ? kayseriData[district as keyof typeof kayseriData] || [] : [];

  return (
    <div className="w-full max-w-[1000px] mx-auto mt-[-40px] relative z-10 font-sans shadow-2xl">
      {/* Tabs */}
      <div className="flex items-end">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold transition-colors ${
              activeTab === tab.id 
                ? 'bg-[#ffde00] text-black h-11' 
                : 'bg-[#e5e5e5] text-[#555] hover:bg-[#d5d5d5] h-10 border-r border-white/50'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
      
      {/* Search Content */}
      <div className="bg-[#f0f0f0] p-4 border-t-4 border-[#ffde00] rounded-b-sm rounded-tr-sm">
        <form id="search-form" action="/" method="GET" className="flex flex-col gap-3">
          {/* Row 1 */}
          <div className="grid grid-cols-5 gap-2">
            <select name="status" className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]">
              <option value="Satılık">Satılık</option>
              <option value="Kiralık">Kiralık</option>
            </select>
            <select name="type" className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]">
              <option value="Konut">Konut</option>
              <option value="Villa">Villa</option>
              <option value="Yalı">Yalı</option>
              <option value="Daire">Daire</option>
            </select>
            <select className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]">
              <option value="Kayseri">Kayseri</option>
            </select>
            <select 
              name="district"
              className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            >
              <option value="">İlçe</option>
              {Object.keys(kayseriData).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select name="neighborhood" className="col-span-1 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]">
              <option value="">Mahalle</option>
              {neighborhoods.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          
          {/* Row 2 */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 w-[200px]">
              <input type="number" name="minPrice" placeholder="Min TL" className="w-1/2 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" />
              <span className="text-[#666] text-xs">-</span>
              <input type="number" name="maxPrice" placeholder="Max TL" className="w-1/2 bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" />
            </div>
            <select name="currency" className="bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] w-[80px] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]">
              <option value="TL">TL</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
            <select name="rooms" className="bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm text-[#333] focus:outline-none focus:border-[#4a90e2] w-[140px] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]">
              <option value="">Oda Sayısı</option>
              <option value="1+1">1+1</option>
              <option value="2+1">2+1</option>
              <option value="3+1">3+1</option>
              <option value="4+1">4+1</option>
              <option value="5+1">5+1</option>
            </select>
            
            <div className="flex-1 flex justify-end gap-2 pl-4">
              <button type="submit" className="bg-[#428bca] hover:bg-[#3071a9] text-white font-bold px-8 py-1.5 rounded-sm text-[13px] transition-colors shadow-sm">
                Ara
              </button>
              <button type="button" className="bg-white hover:bg-[#e6e6e6] text-[#333] border border-[#ccc] font-bold px-4 py-1.5 rounded-sm text-[13px] transition-colors shadow-sm">
                Haritada Ara
              </button>
            </div>
          </div>
          
          {/* Row 3 */}
          <div className="pt-1">
            <button type="button" onClick={() => setIsModalOpen(true)} className="text-[#428bca] hover:underline text-[13px] font-medium inline-block">Daha fazla seçenek göster</button>
          </div>
        </form>
      </div>
      
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-[800px] h-[550px] rounded shadow-2xl flex flex-col relative overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e5e5]">
              <h2 className="text-[16px] font-bold text-[#333]">Tüm Seçenekler</h2>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-[#999] hover:text-[#333] text-3xl leading-none">&times;</button>
            </div>
            
            {/* Body */}
            <div className="flex-1 flex overflow-hidden">
              
              {/* Left Sidebar Menu */}
              <div className="w-[200px] border-r border-[#e5e5e5] bg-white overflow-y-auto">
                <ul className="text-[13px] font-medium text-[#428bca] pb-8">
                  {modalTabs.map(tab => (
                    <li 
                      key={tab}
                      onClick={() => setActiveModalTab(tab)}
                      className={`px-4 py-2.5 cursor-pointer relative ${
                        activeModalTab === tab 
                          ? 'bg-[#f9f9f9] border-y border-[#e5e5e5] font-bold text-[#428bca] border-t-transparent' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      {tab}
                      {activeModalTab === tab && (
                        <>
                          <div className="absolute right-[-1px] top-1/2 -translate-y-1/2 w-0 h-0 border-y-[8px] border-y-transparent border-l-[8px] border-l-[#e5e5e5]"></div>
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[7px] border-y-transparent border-l-[7px] border-l-[#f9f9f9]"></div>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Right Content */}
              <div className="flex-1 p-8 bg-white overflow-y-auto">
                <div className="flex items-center gap-6">
                  <span className="font-bold text-[14px] text-[#333] w-20">{activeModalTab}</span>
                  
                  {activeModalTab === 'Fiyat' && (
                    <>
                      <div className="flex items-center gap-1">
                        <input type="number" placeholder="Min" className="w-[100px] bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" />
                        <span className="text-[#999] px-1">-</span>
                        <input type="number" placeholder="Max" className="w-[100px] bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" />
                      </div>
                      <select className="bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] w-[80px]">
                        <option value="TL">TL</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                      </select>
                    </>
                  )}

                  {(activeModalTab.includes('m²') || activeModalTab === 'Bina Yaşı' || activeModalTab.includes('Kat')) && (
                    <div className="flex items-center gap-1">
                      <input type="number" placeholder="Min" className="w-[100px] bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" />
                      <span className="text-[#999] px-1">-</span>
                      <input type="number" placeholder="Max" className="w-[100px] bg-white border border-[#ccc] rounded-sm px-2 py-1.5 text-sm focus:outline-none focus:border-[#4a90e2] shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)]" />
                    </div>
                  )}

                  {activeModalTab === 'Oda Sayısı' && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {['1+0', '1+1', '2+1', '3+1', '4+1', '5+1 ve üzeri'].map(room => (
                        <label key={room} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{room}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Isıtma' && (
                    <div className="flex flex-col gap-2">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6">
                        {[
                          'Yok', 'Soba', 'Doğalgaz Sobası', 'Kat Kaloriferi', 
                          'Merkezi', 'Merkezi (Pay Ölçer)', 'Kombi (Doğalgaz)', 
                          'Kombi (Elektrik)', 'Yerden Isıtma', 'Klima', 
                          'Fancoil Ünitesi', 'Güneş Enerjisi', 'Elektrikli Radyatör', 
                          'Jeotermal', 'Şömine', 'VRV', 'Isı Pompası'
                        ].map(heat => (
                          <label key={heat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                            <input type="checkbox" className="accent-[#428bca]" />
                            <span>{heat}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {activeModalTab === 'Banyo Sayısı' && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {['1', '2', '3', '4', '5+'].map(bath => (
                        <label key={bath} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{bath}</span>
                        </label>
                      ))}
                    </div>
                  )}
                  
                  {activeModalTab === 'Mutfak' && (
                    <div className="flex items-center gap-4 flex-wrap">
                      {['Açık (Amerikan)', 'Kapalı', 'Ankastre'].map(kitchen => (
                        <label key={kitchen} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{kitchen}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Takaslı' && (
                    <label className="flex items-center gap-1.5 text-sm cursor-pointer">
                      <input type="checkbox" className="accent-[#428bca]" />
                      <span>Evet</span>
                    </label>
                  )}

                  {activeModalTab === 'İlan Tarihi' && (
                    <div className="flex flex-col gap-2">
                      {['Son 1 Gün', 'Son 3 Gün', 'Son 1 Hafta', 'Son 1 Ay'].map(date => (
                        <label key={date} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="radio" name="date" className="accent-[#428bca]" />
                          <span>{date}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Fotoğraf, Video' && (
                    <div className="flex flex-col gap-2">
                      {['Fotoğraflı İlanlar', 'Videolu İlanlar', '3D Turu Olanlar'].map(media => (
                        <label key={media} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{media}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Harita' && (
                    <label className="flex items-center gap-1.5 text-sm cursor-pointer">
                      <input type="checkbox" className="accent-[#428bca]" />
                      <span>Haritada Konumu İşaretli İlanlar</span>
                    </label>
                  )}

                  {activeModalTab === 'Cephe' && (
                    <div className="flex items-center gap-4 flex-wrap">
                      {['Kuzey', 'Güney', 'Doğu', 'Batı'].map(cephe => (
                        <label key={cephe} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{cephe}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'İç Özellikler' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 w-full">
                      {['ADSL', 'Ahşap Doğrama', 'Akıllı Ev', 'Alarm (Hırsız)', 'Alarm (Yangın)', 'Alaturka Tuvalet', 'Alüminyum Doğrama', 'Amerikan Kapı', 'Ankastre Fırın', 'Asansör', 'Balkon', 'Barbekü', 'Beyaz Eşya', 'Boyalı', 'Çelik Kapı', 'Duşakabin', 'Ebeveyn Banyosu', 'Giyinme Odası', 'Gömme Dolap', 'Görüntülü Diafon', 'Hilton Banyo', 'Isıcam', 'Kablo TV', 'Kiler', 'Klima', 'Laminat Zemin', 'Mutfak (Ankastre)', 'Mutfak Doğalgazı', 'Panel Kapı', 'Panjur', 'Parke Zemin', 'PVC Doğrama', 'Seramik Zemin', 'Spot Aydınlatma', 'Şömine', 'Teras', 'Vestiyer', 'Yerden Isıtma'].map(feat => (
                        <label key={feat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{feat}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Dış Özellikler' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 w-full">
                      {['24 Saat Güvenlik', 'Açık Yüzme Havuzu', 'Ahşap Doğrama', 'Asansör', 'Buhar Odası', 'Çocuk Oyun Parkı', 'Güvenlik', 'Hidrofor', 'Isı Yalıtımı', 'Jeneratör', 'Kablo TV', 'Kamera Sistemi', 'Kapalı Garaj', 'Kapalı Yüzme Havuzu', 'Kapıcı', 'Müstakil Havuzlu', 'Otopark', 'Oyun Parkı', 'Sauna', 'Ses Yalıtımı', 'Siding', 'Spor Alanı', 'Su Deposu', 'Tenis Kortu', 'Uydu', 'Yangın Merdiveni'].map(feat => (
                        <label key={feat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{feat}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Muhit' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 w-full">
                      {['Alışveriş Merkezi', 'Belediye', 'Cami', 'Cemevi', 'Denize Sıfır', 'Eczane', 'Eğlence Merkezi', 'Fuar', 'Hastane', 'İlkokul-Ortaokul', 'İtfaiye', 'Lise', 'Market', 'Park', 'Polis Merkezi', 'Sağlık Ocağı', 'Semt Pazarı', 'Spor Salonu', 'Şehir Merkezi', 'Üniversite'].map(feat => (
                        <label key={feat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{feat}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Ulaşım' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 w-full">
                      {['Avrasya Tüneli', 'Boğaziçi Köprüleri', 'Caddeye Yakın', 'Deniz Otobüsü', 'Dolmuş', 'E-5', 'Havaalanı', 'İskele', 'Marmaray', 'Metro', 'Metrobüs', 'Minibüs', 'Otobüs Durağı', 'Sahil', 'TEM', 'Tramvay'].map(feat => (
                        <label key={feat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{feat}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Manzara' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 w-full">
                      {['Boğaz', 'Deniz', 'Doğa', 'Göl', 'Havuz', 'Orman', 'Şehir'].map(feat => (
                        <label key={feat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{feat}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Konut Tipi' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 w-full">
                      {['Ara Kat', 'Ara Kat Dubleks', 'Bahçeli', 'Bahçe Dubleksi', 'Çatı Dubleksi', 'Düz Giriş', 'En Üst Kat', 'Giriş Kat', 'Müstakil Girişli', 'Ters Dubleks', 'Tripleks', 'Zemin Kat'].map(feat => (
                        <label key={feat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{feat}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {activeModalTab === 'Engelliye ve Yaşlıya Uygun' && (
                    <div className="grid grid-cols-2 gap-y-3 gap-x-6 w-full">
                      {['Araç Otoparkı', 'Asansör', 'Banyo', 'Geniş Koridor', 'Kapı', 'Mutfak', 'Park', 'Rampa', 'Tutamak / Korkuluk'].map(feat => (
                        <label key={feat} className="flex items-center gap-1.5 text-sm cursor-pointer">
                          <input type="checkbox" className="accent-[#428bca]" />
                          <span>{feat}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
            </div>
            
            {/* Footer */}
            <div className="border-t border-[#e5e5e5] px-6 py-4 flex items-center justify-between bg-white">
              <span className="text-[12px] text-[#999]">* Seçtiğiniz kriterler <span className="text-[#f39c12]">turuncu</span> renkte gösterilmiştir.</span>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="text-[#428bca] text-[14px] hover:underline">Vazgeç</button>
                <span className="text-[#ccc] text-[12px]">|</span>
                <button type="submit" form="search-form" className="bg-[#428bca] hover:bg-[#3071a9] text-white font-bold px-8 py-2 rounded-sm text-[13px] transition-colors shadow-sm">Ara</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
