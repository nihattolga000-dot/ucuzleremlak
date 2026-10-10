'use client';

import { useRouter } from 'next/navigation';
import { useState, useRef, useTransition, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const MapPicker = dynamic(() => import('@/components/MapPicker'), {
  ssr: false,
  loading: () => <div className="h-[300px] w-full bg-zinc-800 animate-pulse rounded-lg border border-zinc-700 flex items-center justify-center text-zinc-500">Harita Yükleniyor...</div>
});

type Step = 1 | 2 | 3 | 4;

const PROPERTY_TYPES = [
  { value: 'Konut', label: 'Konut', icon: 'apartment', desc: 'Daire, Rezidans, Stüdyo' },
  { value: 'Villa & Malikane', label: 'Villa & Malikane', icon: 'villa', desc: 'Villa, Köşk, Müstakil Ev' },
  { value: 'Ticari', label: 'Ticari', icon: 'corporate_fare', desc: 'İşyeri, Plaza, Depo' },
  { value: 'Arsa', label: 'Arsa & Arazi', icon: 'landscape', desc: 'Arsa, Tarla, Bağ & Bahçe' },
];

const STATUS_OPTIONS = [
  { value: 'Satılık', label: 'Satılık', icon: 'sell', desc: 'Mülkü satmak istiyorum' },
  { value: 'Kiralık', label: 'Kiralık', icon: 'key', desc: 'Mülkü kiralamak istiyorum' },
];

const BEDROOMS_OPTIONS = ['1+0', '1+1', '2+1', '3+1', '4+1', '5+1', '5+2', '6+', 'Diğer'];
const HEATING_OPTIONS = ['', 'Kombi (Doğalgaz)', 'Merkezi (Doğalgaz)', 'Yerden Isıtma', 'Klima', 'Soba', 'Yok', 'Diğer'];
const PARKING_OPTIONS = ['', 'Yok', 'Açık Otopark', 'Kapalı Otopark', '1 Araç', '2 Araç', '3+ Araç'];
const BUILDING_AGE_OPTIONS = ['', 'Sıfır (0)', '1-5 Yıl', '6-10 Yıl', '11-15 Yıl', '16-20 Yıl', '21+ Yıl'];
const USAGE_OPTIONS = ['', 'Boş', 'Kiracılı', 'Mülk Sahibi Kullanıyor', 'Hemen Taşınmaya Uygun'];
const TITLE_OPTIONS = ['', 'Kat Mülkiyeti', 'Kat İrtifakı', 'Hisseli Tapu', 'Devre Mülk', 'İpoteksiz / Temiz'];
const CURRENCY_OPTIONS = ['TRY', 'USD', 'EUR'];

const KITCHEN_OPTIONS = ['Açık (Amerikan)', 'Kapalı', 'Ankastre'];
const FACADE_OPTIONS = ['Kuzey', 'Güney', 'Doğu', 'Batı'];
const INTERIOR_OPTIONS = ['ADSL', 'Ahşap Doğrama', 'Akıllı Ev', 'Alarm (Hırsız)', 'Alarm (Yangın)', 'Alaturka Tuvalet', 'Alüminyum Doğrama', 'Amerikan Kapı', 'Ankastre Fırın', 'Asansör', 'Balkon', 'Barbekü', 'Beyaz Eşya', 'Boyalı', 'Çelik Kapı', 'Duşakabin', 'Ebeveyn Banyosu', 'Giyinme Odası', 'Gömme Dolap', 'Görüntülü Diafon', 'Hilton Banyo', 'Isıcam', 'Kablo TV', 'Kiler', 'Klima', 'Laminat Zemin', 'Mutfak (Ankastre)', 'Mutfak Doğalgazı', 'Panel Kapı', 'Panjur', 'Parke Zemin', 'PVC Doğrama', 'Seramik Zemin', 'Spot Aydınlatma', 'Şömine', 'Teras', 'Vestiyer', 'Yerden Isıtma'];
const EXTERIOR_OPTIONS = ['24 Saat Güvenlik', 'Açık Yüzme Havuzu', 'Ahşap Doğrama', 'Asansör', 'Buhar Odası', 'Çocuk Oyun Parkı', 'Güvenlik', 'Hidrofor', 'Isı Yalıtımı', 'Jeneratör', 'Kablo TV', 'Kamera Sistemi', 'Kapalı Garaj', 'Kapalı Yüzme Havuzu', 'Kapıcı', 'Müstakil Havuzlu', 'Otopark', 'Oyun Parkı', 'Sauna', 'Ses Yalıtımı', 'Siding', 'Spor Alanı', 'Su Deposu', 'Tenis Kortu', 'Uydu', 'Yangın Merdiveni'];
const NEIGHBORHOOD_OPTIONS = ['Alışveriş Merkezi', 'Belediye', 'Cami', 'Cemevi', 'Denize Sıfır', 'Eczane', 'Eğlence Merkezi', 'Fuar', 'Hastane', 'İlkokul-Ortaokul', 'İtfaiye', 'Lise', 'Market', 'Park', 'Polis Merkezi', 'Sağlık Ocağı', 'Semt Pazarı', 'Spor Salonu', 'Şehir Merkezi', 'Üniversite'];
const TRANSPORTATION_OPTIONS = ['Avrasya Tüneli', 'Boğaziçi Köprüleri', 'Caddeye Yakın', 'Deniz Otobüsü', 'Dolmuş', 'E-5', 'Havaalanı', 'İskele', 'Marmaray', 'Metro', 'Metrobüs', 'Minibüs', 'Otobüs Durağı', 'Sahil', 'TEM', 'Tramvay'];
const VIEW_OPTIONS = ['Boğaz', 'Deniz', 'Doğa', 'Göl', 'Havuz', 'Orman', 'Şehir'];
const DISABLED_OPTIONS = ['Araç Otoparkı', 'Asansör', 'Banyo', 'Geniş Koridor', 'Kapı', 'Mutfak', 'Park', 'Rampa', 'Tutamak / Korkuluk'];

function MultiSelectDropdown({ label, options, value, onChange }: { label: string, options: string[], value: string, onChange: (v: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selected = value ? value.split(',').map(s => s.trim()).filter(Boolean) : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function toggleOption(opt: string) {
    if (selected.includes(opt)) {
      onChange(selected.filter(s => s !== opt).join(', '));
    } else {
      onChange([...selected, opt].join(', '));
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      <label className="block text-xs font-medium text-zinc-400 mb-1">{label}</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-zinc-950 border border-zinc-700 hover:border-zinc-500 rounded-lg px-3 py-2 text-white text-sm cursor-pointer min-h-[38px] flex items-center"
      >
        <div className="flex-1 truncate">
          {selected.length === 0 && <span className="text-zinc-600">Seçiniz...</span>}
          {selected.length > 0 && selected.length <= 2 && selected.join(', ')}
          {selected.length > 2 && `${selected.length} seçim yapıldı`}
        </div>
        <span className="material-symbols-outlined text-zinc-500 text-[18px]">expand_more</span>
      </div>
      
      {isOpen && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl max-h-60 overflow-y-auto py-2">
          {options.map(opt => (
            <label key={opt} className="flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-800 cursor-pointer">
              <input 
                type="checkbox" 
                checked={selected.includes(opt)} 
                onChange={() => toggleOption(opt)} 
                className="accent-rose-500 w-3.5 h-3.5 rounded-sm"
              />
              <span className="text-sm text-zinc-200">{opt}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AddProperty() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [step, setStep] = useState<Step>(1);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // All field values stored in state
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('TRY');
  const [location, setLocation] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('1');
  const [area, setArea] = useState('');
  const [heating, setHeating] = useState('');
  const [parking, setParking] = useState('');
  const [buildingAge, setBuildingAge] = useState('');
  const [buildingCondition, setBuildingCondition] = useState('');
  const [usageStatus, setUsageStatus] = useState('');
  const [titleStatus, setTitleStatus] = useState('');
  const [features, setFeatures] = useState({
    isExclusive: false,
    hasVerifiedTitle: false,
    inComplex: false,
    hasLandscapeView: false,
    hasPool: false,
    hasGarage: false,
    isSmartHome: false,
    isCreditEligible: true,
  });

  const [isExchangeable, setIsExchangeable] = useState(false);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string>('');
  const [tour3DUrl, setTour3DUrl] = useState('');
  const [kitchen, setKitchen] = useState('');
  const [facade, setFacade] = useState('');
  const [interiorFeatures, setInteriorFeatures] = useState('');
  const [exteriorFeatures, setExteriorFeatures] = useState('');
  const [neighborhoodFeatures, setNeighborhoodFeatures] = useState('');
  const [transportation, setTransportation] = useState('');
  const [viewFeatures, setViewFeatures] = useState('');
  const [suitableForDisabled, setSuitableForDisabled] = useState('');
  const [mapLocation, setMapLocation] = useState('');

  function toggleFeature(key: keyof typeof features) {
    setFeatures((f) => ({ ...f, [key]: !f[key] }));
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(files);
    setPreviewImages(files.map((f) => URL.createObjectURL(f)));
  }

  function removeImage(index: number) {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function handleSubmit() {
    setError('');

    // Build FormData entirely from state — no DOM dependency
    const fd = new FormData();
    fd.append('title', title);
    fd.append('description', description);
    fd.append('price', price);
    fd.append('currency', currency);
    fd.append('location', location);
    fd.append('status', status);
    fd.append('type', type);
    fd.append('bedrooms', bedrooms);
    fd.append('bathrooms', bathrooms);
    fd.append('area', area);
    fd.append('heating', heating);
    fd.append('parking', parking);
    fd.append('buildingAge', buildingAge);
    fd.append('buildingCondition', buildingCondition);
    fd.append('usageStatus', usageStatus);
    fd.append('titleStatus', titleStatus);
    fd.append('kitchen', kitchen);
    fd.append('facade', facade);
    fd.append('interiorFeatures', interiorFeatures);
    fd.append('exteriorFeatures', exteriorFeatures);
    fd.append('neighborhoodFeatures', neighborhoodFeatures);
    fd.append('transportation', transportation);
    fd.append('viewFeatures', viewFeatures);
    fd.append('suitableForDisabled', suitableForDisabled);
    fd.append('mapLocation', mapLocation);
    
    if (isExchangeable) fd.append('isExchangeable', 'on');
    if (tour3DUrl) fd.append('tour3DUrl', tour3DUrl);
    if (videoFile) fd.append('videoFile', videoFile);

    Object.entries(features).forEach(([k, v]) => {
      if (v) fd.append(k, 'on');
    });

    for (const file of selectedFiles) {
      fd.append('images', file);
    }

    startTransition(async () => {
      try {
        // Dynamic import to avoid any module-level issues
        const { addProperty } = await import('@/app/actions/property');
        const result = await addProperty(fd);
        if (result?.error) {
          setError(result.error);
        } else {
          router.push('/admin');
        }
      } catch (e: unknown) {
        console.error('Submit error:', e);
        setError(e instanceof Error ? e.message : 'Beklenmeyen bir hata oluştu.');
      }
    });
  }

  const STEPS = [
    { num: 1, label: 'Kategori' },
    { num: 2, label: 'İlan Bilgileri' },
    { num: 3, label: 'Özellikler' },
    { num: 4, label: 'Fotoğraflar' },
  ];

  const isLoading = isPending;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin" className="w-9 h-9 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors">
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-white">Yeni İlan Ekle</h1>
          <p className="text-zinc-500 text-sm mt-0.5">Adım adım ilan bilgilerinizi girin</p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center mb-8">
        {STEPS.map((s, i) => (
          <div key={s.num} className="flex items-center flex-1">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${
                step > s.num ? 'bg-rose-600 text-white' :
                step === s.num ? 'bg-rose-600 text-white ring-4 ring-rose-600/20' :
                'bg-zinc-800 text-zinc-500'
              }`}>
                {step > s.num ? <span className="material-symbols-outlined text-[16px]">check</span> : s.num}
              </div>
              <span className={`text-sm font-medium whitespace-nowrap ${step >= s.num ? 'text-white' : 'text-zinc-600'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px flex-1 mx-3 ${step > s.num ? 'bg-rose-600' : 'bg-zinc-800'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">error</span>
          {error}
        </div>
      )}

      {/* ── STEP 1: Kategori ── */}
      {step === 1 && (
        <div className="bg-zinc-900 border border-white/10 rounded-xl p-8">
          <h2 className="text-lg font-semibold text-white mb-2">Adım Adım Kategori Seçin</h2>
          <p className="text-zinc-500 text-sm mb-6">İlan türünü ve durumunu seçerek başlayın.</p>

          <div className="mb-8">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">İlan Durumu</h3>
            <div className="grid grid-cols-2 gap-3">
              {STATUS_OPTIONS.map((opt) => (
                <button key={opt.value} type="button" onClick={() => setStatus(opt.value)}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${status === opt.value ? 'border-rose-500 bg-rose-500/10' : 'border-zinc-800 bg-zinc-800/50 hover:border-zinc-600'}`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${status === opt.value ? 'bg-rose-600' : 'bg-zinc-700'}`}>
                    <span className="material-symbols-outlined text-white text-[20px]">{opt.icon}</span>
                  </div>
                  <div>
                    <div className={`font-semibold ${status === opt.value ? 'text-rose-400' : 'text-white'}`}>{opt.label}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{opt.desc}</div>
                  </div>
                  {status === opt.value && <span className="material-symbols-outlined text-rose-400 text-[20px] ml-auto">check_circle</span>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Mülk Tipi</h3>
            <div className="grid grid-cols-2 gap-3">
              {PROPERTY_TYPES.map((opt) => (
                <button key={opt.value} type="button" onClick={() => setType(opt.value)}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${type === opt.value ? 'border-rose-500 bg-rose-500/10' : 'border-zinc-800 bg-zinc-800/50 hover:border-zinc-600'}`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${type === opt.value ? 'bg-rose-600' : 'bg-zinc-700'}`}>
                    <span className="material-symbols-outlined text-white text-[20px]">{opt.icon}</span>
                  </div>
                  <div>
                    <div className={`font-semibold ${type === opt.value ? 'text-rose-400' : 'text-white'}`}>{opt.label}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{opt.desc}</div>
                  </div>
                  {type === opt.value && <span className="material-symbols-outlined text-rose-400 text-[20px] ml-auto">check_circle</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button type="button" disabled={!type || !status} onClick={() => setStep(2)}
              className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors">
              Devam Et
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 2: İlan Bilgileri ── */}
      {step === 2 && (
        <div className="bg-zinc-900 border border-white/10 rounded-xl p-8 space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-white mb-1">İlan Bilgileri</h2>
            <p className="text-zinc-500 text-sm">{status} · {type}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">İlan Başlığı <span className="text-rose-500">*</span></label>
            <input value={title} onChange={e => setTitle(e.target.value)} type="text" maxLength={100}
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
              placeholder="Örn: Boğaz Manzaralı Ultra Lüks Villa" />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Açıklama <span className="text-rose-500">*</span></label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={5}
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors resize-none"
              placeholder="İlanınızı detaylı biçimde tanımlayın..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Fiyat <span className="text-rose-500">*</span></label>
            <div className="flex gap-3">
              <input value={price} onChange={e => setPrice(e.target.value)} type="number" min="0"
                className="flex-1 bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
                placeholder="0" />
              <select value={currency} onChange={e => setCurrency(e.target.value)}
                className="w-28 bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-3 py-3 text-white focus:outline-none transition-colors appearance-none cursor-pointer">
                {CURRENCY_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Konum <span className="text-rose-500">*</span></label>
            <input value={location} onChange={e => setLocation(e.target.value)} type="text"
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
              placeholder="Örn: Tarabya, Sarıyer, İstanbul" />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Harita Konumu Seçin (Haritaya Tıklayın)</label>
            <MapPicker 
              onLocationSelect={(lat, lng, address) => {
                setMapLocation(`${lat},${lng}`);
                if (address) {
                  setLocation(address);
                }
              }} 
              initialLat={mapLocation ? parseFloat(mapLocation.split(',')[0]) : undefined}
              initialLng={mapLocation ? parseFloat(mapLocation.split(',')[1]) : undefined}
              searchQuery={location}
            />
            {mapLocation && <div className="text-xs text-rose-400 mt-2">Seçilen Koordinat: {mapLocation}</div>}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Oda Sayısı <span className="text-rose-500">*</span></label>
              <select value={bedrooms} onChange={e => setBedrooms(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-3 py-3 text-white focus:outline-none transition-colors appearance-none cursor-pointer">
                <option value="">Seçin</option>
                {BEDROOMS_OPTIONS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Banyo <span className="text-rose-500">*</span></label>
              <input value={bathrooms} onChange={e => setBathrooms(e.target.value)} type="number" min="0" max="20"
                className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Alan (m²) <span className="text-rose-500">*</span></label>
              <input value={area} onChange={e => setArea(e.target.value)} type="number" min="0"
                className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
                placeholder="0" />
            </div>
          </div>

          <div className="pt-2 flex justify-between">
            <button type="button" onClick={() => setStep(1)}
              className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-600 text-sm font-medium transition-colors">
              <span className="material-symbols-outlined text-[18px]">arrow_back</span> Geri
            </button>
            <button type="button" onClick={() => {
              if (!title.trim()) { setError('İlan başlığı zorunludur.'); return; }
              if (!price) { setError('Fiyat zorunludur.'); return; }
              if (!location.trim()) { setError('Konum zorunludur.'); return; }
              setError('');
              setStep(3);
            }}
              className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors">
              Devam Et <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 3: Özellikler ── */}
      {step === 3 && (
        <div className="bg-zinc-900 border border-white/10 rounded-xl p-8 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-white mb-1">Detaylı Özellikler</h2>
            <p className="text-zinc-500 text-sm">Teknik bilgiler ve öne çıkan özellikler</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {([
              { label: 'Isıtma Sistemi', val: heating, set: setHeating, opts: HEATING_OPTIONS },
              { label: 'Otopark', val: parking, set: setParking, opts: PARKING_OPTIONS },
              { label: 'Bina Yaşı', val: buildingAge, set: setBuildingAge, opts: BUILDING_AGE_OPTIONS },
              { label: 'Kullanım Durumu', val: usageStatus, set: setUsageStatus, opts: USAGE_OPTIONS },
              { label: 'Tapu Durumu', val: titleStatus, set: setTitleStatus, opts: TITLE_OPTIONS },
            ] as { label: string; val: string; set: (v: string) => void; opts: string[] }[]).map(f => (
              <div key={f.label}>
                <label className="block text-sm font-medium text-zinc-300 mb-2">{f.label}</label>
                <select value={f.val} onChange={e => f.set(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-3 py-3 text-white focus:outline-none transition-colors appearance-none cursor-pointer">
                  {f.opts.map(o => <option key={o} value={o}>{o || 'Belirtilmemiş'}</option>)}
                </select>
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Bina Durumu</label>
              <input value={buildingCondition} onChange={e => setBuildingCondition(e.target.value)} type="text"
                className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
                placeholder="Örn: Boş, İskanlı" />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-300 mb-4">Öne Çıkan Özellikler</h3>
            <div className="grid grid-cols-2 gap-3">
              {([
                { key: 'isExclusive', label: 'Tek Yetkili Portföy', icon: 'workspace_premium' },
                { key: 'hasVerifiedTitle', label: 'Doğrulanmış Tapu', icon: 'verified' },
                { key: 'inComplex', label: 'Site / Tesis İçinde', icon: 'holiday_village' },
                { key: 'hasLandscapeView', label: 'Manzaralı', icon: 'landscape' },
                { key: 'hasPool', label: 'Özel Yüzme Havuzu', icon: 'pool' },
                { key: 'hasGarage', label: 'Kapalı Garaj', icon: 'garage' },
                { key: 'isSmartHome', label: 'Akıllı Ev & Otomasyon', icon: 'smart_home' },
                { key: 'isCreditEligible', label: 'Krediye Uygun', icon: 'account_balance' },
              ] as { key: keyof typeof features; label: string; icon: string }[]).map(feat => (
                <button key={feat.key} type="button" onClick={() => toggleFeature(feat.key)}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${features[feat.key] ? 'border-rose-500 bg-rose-500/10' : 'border-zinc-800 bg-zinc-800/50 hover:border-zinc-600'}`}>
                  <span className={`material-symbols-outlined text-[20px] ${features[feat.key] ? 'text-rose-400' : 'text-zinc-500'}`}>{feat.icon}</span>
                  <span className={`text-sm font-medium ${features[feat.key] ? 'text-rose-300' : 'text-zinc-400'}`}>{feat.label}</span>
                  {features[feat.key] && <span className="material-symbols-outlined text-rose-400 text-[16px] ml-auto">check</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-300 mb-4">Takas Özelliği</h3>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
                  <input type="checkbox" checked={isExchangeable} onChange={e => setIsExchangeable(e.target.checked)} className="accent-rose-500 w-4 h-4" />
                  Takaslı
                </label>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-300 mb-4">Detaylı Kriterler</h3>
            <div className="grid grid-cols-2 gap-4">
              <MultiSelectDropdown label="Mutfak" options={KITCHEN_OPTIONS} value={kitchen} onChange={setKitchen} />
              <MultiSelectDropdown label="Cephe" options={FACADE_OPTIONS} value={facade} onChange={setFacade} />
              <MultiSelectDropdown label="İç Özellikler" options={INTERIOR_OPTIONS} value={interiorFeatures} onChange={setInteriorFeatures} />
              <MultiSelectDropdown label="Dış Özellikler" options={EXTERIOR_OPTIONS} value={exteriorFeatures} onChange={setExteriorFeatures} />
              <MultiSelectDropdown label="Muhit" options={NEIGHBORHOOD_OPTIONS} value={neighborhoodFeatures} onChange={setNeighborhoodFeatures} />
              <MultiSelectDropdown label="Ulaşım" options={TRANSPORTATION_OPTIONS} value={transportation} onChange={setTransportation} />
              <MultiSelectDropdown label="Manzara" options={VIEW_OPTIONS} value={viewFeatures} onChange={setViewFeatures} />
              <MultiSelectDropdown label="Engelliye / Yaşlıya Uygun" options={DISABLED_OPTIONS} value={suitableForDisabled} onChange={setSuitableForDisabled} />
            </div>
          </div>

          <div className="pt-2 flex justify-between">
            <button type="button" onClick={() => setStep(2)}
              className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-600 text-sm font-medium transition-colors">
              <span className="material-symbols-outlined text-[18px]">arrow_back</span> Geri
            </button>
            <button type="button" onClick={() => { setError(''); setStep(4); }}
              className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors">
              Devam Et <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 4: Medya (Fotoğraflar, Video & Sanal Tur) ── */}
      {step === 4 && (
        <div className="bg-zinc-900 border border-white/10 rounded-xl p-8 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-white mb-1">Medya (Fotoğraflar, Video & Sanal Tur)</h2>
            <p className="text-zinc-500 text-sm">Görselleri ve diğer medya bağlantılarını ekleyin (Video ve 3D Tur zorunlu değildir).</p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {/* Fotoğraflar */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-300">Fotoğraflar</h3>
              <div className="relative border-2 border-dashed border-zinc-700 hover:border-rose-500/50 rounded-xl p-6 flex flex-col items-center gap-3 cursor-pointer transition-colors group"
                onClick={() => fileInputRef.current?.click()}>
                <div className="w-12 h-12 rounded-full bg-zinc-800 group-hover:bg-rose-600/10 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-zinc-500 group-hover:text-rose-400 text-[24px] transition-colors">add_photo_alternate</span>
                </div>
                <div className="text-center">
                  <p className="text-white text-sm font-medium">Fotoğraf yüklemek için tıklayın</p>
                  <p className="text-zinc-500 text-xs mt-1">Birden fazla seçebilirsiniz</p>
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              </div>
            </div>

            {/* Video Yükleme */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-300">Video Yükle (İsteğe Bağlı)</h3>
              <div className="relative border-2 border-dashed border-zinc-700 hover:border-rose-500/50 rounded-xl p-6 flex flex-col items-center gap-3 cursor-pointer transition-colors group">
                <div className="w-12 h-12 rounded-full bg-zinc-800 group-hover:bg-rose-600/10 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-zinc-500 group-hover:text-rose-400 text-[24px] transition-colors">videocam</span>
                </div>
                <div className="text-center">
                  <p className="text-white text-sm font-medium">{videoFile ? videoFile.name : 'Video yüklemek için tıklayın'}</p>
                  <p className="text-zinc-500 text-xs mt-1">Maks 50MB (MP4, WebM)</p>
                </div>
                <input type="file" accept="video/mp4,video/webm" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setVideoFile(file);
                    setVideoPreview(URL.createObjectURL(file));
                  }
                }} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">3D Sanal Tur Bağlantısı (İsteğe Bağlı)</label>
            <input value={tour3DUrl} onChange={e => setTour3DUrl(e.target.value)} type="url"
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-rose-500 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
              placeholder="Örn: https://my.matterport.com/show/?m=..." />
          </div>

          {(previewImages.length > 0 || videoPreview) && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-zinc-400">Yüklenen Medyalar</p>
              <div className="grid grid-cols-4 gap-3">
                {videoPreview && (
                  <div className="relative group rounded-lg overflow-hidden border border-white/10 aspect-[4/3] bg-black flex items-center justify-center">
                    <video src={videoPreview} className="w-full h-full object-cover opacity-50" />
                    <span className="material-symbols-outlined absolute text-white text-3xl">play_circle</span>
                    <button type="button" onClick={() => { setVideoFile(null); setVideoPreview(''); }}
                      className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/60 hover:bg-rose-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <span className="material-symbols-outlined text-white text-[14px]">close</span>
                    </button>
                  </div>
                )}
                {previewImages.map((url, i) => (
                  <div key={i} className="relative group rounded-lg overflow-hidden border border-white/10 aspect-[4/3]">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                    {i === 0 && <div className="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">KAPAK</div>}
                    <button type="button" onClick={() => removeImage(i)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/60 hover:bg-rose-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <span className="material-symbols-outlined text-white text-[14px]">close</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Özet */}
          <div className="bg-zinc-800/50 border border-white/10 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-zinc-300 mb-3">İlan Özeti</h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-zinc-400">
              <div><span className="text-zinc-600">Durum:</span> {status}</div>
              <div><span className="text-zinc-600">Tip:</span> {type}</div>
              <div><span className="text-zinc-600">Başlık:</span> <span className="text-white truncate">{title || '—'}</span></div>
              <div><span className="text-zinc-600">Fiyat:</span> {price ? `${Number(price).toLocaleString('tr-TR')} ${currency}` : '—'}</div>
              <div><span className="text-zinc-600">Konum:</span> {location || '—'}</div>
              <div><span className="text-zinc-600">Fotoğraf:</span> {previewImages.length} adet</div>
            </div>
          </div>

          <div className="pt-2 flex justify-between">
            <button type="button" onClick={() => setStep(3)}
              className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-600 text-sm font-medium transition-colors">
              <span className="material-symbols-outlined text-[18px]">arrow_back</span> Geri
            </button>
            <button type="button" disabled={isLoading} onClick={handleSubmit}
              className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-lg shadow-rose-600/20">
              {isLoading ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Kaydediliyor...</>
              ) : (
                <><span className="material-symbols-outlined text-[18px]">check</span> İlanı Yayınla</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
