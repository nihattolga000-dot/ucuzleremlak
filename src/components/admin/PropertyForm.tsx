'use client';

import { useRouter } from 'next/navigation';
import { useState, useRef, useTransition, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const MapPicker = dynamic(() => import('@/components/MapPicker'), {
  ssr: false,
  loading: () => (
    <div className="h-[280px] w-full bg-zinc-800 animate-pulse rounded-lg border border-zinc-700 flex items-center justify-center text-zinc-400 text-sm">
      <span className="material-symbols-outlined mr-2 animate-spin text-[20px]">progress_activity</span>
      Harita yükleniyor...
    </div>
  ),
});

export const PROPERTY_TYPES = [
  { value: 'Konut', label: 'Konut / Daire', icon: 'apartment', desc: 'Daire, Rezidans, Stüdyo, Loft' },
  { value: 'Villa & Malikane', label: 'Villa & Malikane', icon: 'villa', desc: 'Müstakil Villa, Köşk, Çiftlik Evi' },
  { value: 'Ticari', label: 'Ticari & İş Yeri', icon: 'corporate_fare', desc: 'Ofis, Mağaza, Plaza, Dükkan, Depo' },
  { value: 'Arsa', label: 'Arsa & Arazi', icon: 'landscape', desc: 'İmarlı Arsa, Tarla, Bağ & Bahçe' },
  { value: 'Bina', label: 'Komple Bina', icon: 'domain', desc: 'Satılık / Kiralık Komple Blok veya Bina' },
];

export const STATUS_OPTIONS = [
  { value: 'Satılık', label: 'Satılık', icon: 'sell', desc: 'Mülk satılık olarak listelenecektir' },
  { value: 'Kiralık', label: 'Kiralık', icon: 'key', desc: 'Mülk kiralık olarak listelenecektir' },
  { value: 'Devren Satılık', label: 'Devren Satılık', icon: 'storefront', desc: 'İşletme / Ticari devir satışı' },
  { value: 'Devren Kiralık', label: 'Devren Kiralık', icon: 'real_estate_agent', desc: 'İşletme / Ticari devir kiralama' },
];

export const TITLE_OPTIONS = [
  '',
  'Kat Mülkiyeti (İskanlı)',
  'Kat İrtifakı',
  'Kooperatif Hisseli / Üyeliği',
  'Hisseli Tapu',
  'Müstakil Parsel (Müstakil Tapu)',
  'Arsa Paylı Tapu',
  'Tahsisli Tapu',
  'Zilliyetlik',
  'İntifa Hakkı',
  'Devre Mülk',
  'Bilinmiyor / Belirtilmemiş',
];

export const USAGE_OPTIONS = [
  '',
  'Boş (Hemen Taşınmaya Uygun)',
  'Mülk Sahibi Oturuyor',
  'Kiracılı (Yatırımlık)',
  'İnşaat Halinde / Yapım Aşamasında',
  'Natamam (İleri Kaba)',
];

export const FROM_WHO_OPTIONS = [
  'Emlak Ofisinden (Yetkili)',
  'Sahibinden',
  'Müteahhitten / İnşaat Firmasından',
  'Bankadan',
  'İcradan',
];

export const BEDROOMS_OPTIONS = [
  '1+0 (Stüdyo)',
  '1+1',
  '2+0',
  '2+1',
  '3+1',
  '3+2',
  '4+1',
  '4+2',
  '5+1',
  '5+2',
  '6+1',
  '6+2',
  '7+ ve üzeri',
  'Müstakil / Özel Oda Düzeni',
];

export const FLOOR_OPTIONS = [
  '',
  'Bodrum Kat',
  'Zemin Kat',
  'Giriş Katı',
  'Yüksek Giriş',
  'Bahçe Katı',
  '1. Kat',
  '2. Kat',
  '3. Kat',
  '4. Kat',
  '5. Kat',
  '6. Kat',
  '7. Kat',
  '8. Kat',
  '9. Kat',
  '10. Kat',
  '11. Kat',
  '12. Kat',
  '13. Kat',
  '14. Kat',
  '15. Kat',
  '16-20. Kat',
  '20+ Kat',
  'Çatı Katı',
  'En Üst Kat',
  'Dubleks',
  'Ters Dubleks',
  'Çatı Dubleksi',
  'Bahçe Dubleksi',
  'Tripleks',
  'Penthouse',
  'Müstakil / Villa Katı',
];

export const TOTAL_FLOOR_OPTIONS = [
  '',
  '1 Katlı (Tek Kat)',
  '2 Katlı',
  '3 Katlı',
  '4 Katlı',
  '5 Katlı',
  '6 Katlı',
  '7 Katlı',
  '8 Katlı',
  '9 Katlı',
  '10 Katlı',
  '11 Katlı',
  '12 Katlı',
  '13 Katlı',
  '14 Katlı',
  '15 Katlı',
  '16-20 Katlı',
  '20+ Katlı',
];

export const BALCONY_OPTIONS = [
  '',
  'Yok',
  '1 Balkon',
  '2 Balkon',
  '3+ Balkon',
  'Cam Balkon (Katlanır)',
  'Kapalı Balkon',
  'Fransız Balkon',
  'Teras / Veranda',
  'Geniş Çift Teras',
];

export const HEATING_OPTIONS = [
  '',
  'Bireysel Kombi (Doğalgaz)',
  'Yerden Isıtma (Bireysel)',
  'Yerden Isıtma (Merkezi)',
  'Merkezi Sistem (Doğalgaz)',
  'Merkezi (Pay Ölçerli)',
  'Klima / VRF Altyapısı',
  'Isı Pompası',
  'Jeotermal Isıtma',
  'Güneş Enerjisi',
  'Katı Yakıt / Soba',
  'Isıtma Yok',
];

export const PARKING_OPTIONS = [
  '',
  'Kapalı Otopark (Tahsisli)',
  'Açık Otopark',
  'Kapalı & Açık Otopark',
  'Özel Müstakil Garaj',
  'Çok Katlı Otopark',
  'Otopark Yok',
];

export const BUILDING_AGE_OPTIONS = [
  '',
  '0 (Sıfır Bina)',
  '1 Yaşında',
  '2 Yaşında',
  '3 Yaşında',
  '4 Yaşında',
  '5 Yaşında',
  '6-10 Yıl',
  '11-15 Yıl',
  '16-20 Yıl',
  '21-25 Yıl',
  '26-30 Yıl',
  '31 ve Üzeri',
];

export const KITCHEN_OPTIONS = [
  '',
  'Kapalı (Ayrı) Mutfak',
  'Amerikan (Açık) Mutfak',
  'Ada Mutfak',
  'Ankastre Mutfak',
  'L Tipi Mutfak',
  'Mutfak Nişi',
];

export const FACADE_OPTIONS = [
  'Kuzey',
  'Güney',
  'Doğu',
  'Batı',
  'Kuzey-Güney',
  'Doğu-Batı',
  'Güney-Batı',
  'Güney-Doğu',
  'Kuzey-Doğu',
  'Kuzey-Batı',
  '3 Cepheli (Açık)',
  '4 Cepheli (Tam Bağımsız)',
];

export const INTERIOR_OPTIONS = [
  'Akıllı Ev Otomasyonu',
  'Ankastre Mutfak (Ocak, Fırın, Davlumbaz)',
  'Ebeveyn Banyosu',
  'Giyinme Odası',
  'Çamaşır Odası',
  'Kiler / Erzak Odası',
  'Hilton Lavabo & Banyo Dolabı',
  'Duşakabin',
  'Jakuzi / Masajlı Küvet',
  'Alaturka Tuvalet',
  'Gömme Dolap',
  'Vestiyer / Portmanto',
  'Çelik Kapı (Yüksek Güvenlikli)',
  'Lake / Amerikan Panel İç Kapılar',
  'Yerden Isıtma Tesisatı',
  'Bireysel Doğalgaz Kombi',
  'Termosifon / Şofben',
  'Isıcam & PVC Çift Cam Doğrama',
  'Alüminyum Doğrama & Konfor Cam',
  'Otomatik / Motorlu Panjur',
  'Sineklik',
  'Laminat Parke',
  'Masif / Ahşap Parke',
  'Granit / Seramik / Mermer Zemin',
  'Spot & LED Gizli Işıklandırma',
  'Asma Tavan & Alçıpan',
  'Duvar Kağıdı (İthal)',
  'Dekoratif Duvar Çıtaları & Boyalı',
  'Şömine (Odunlu / Biyoetanol / Elektrikli)',
  'Barbekü (Balkonda / Terasta)',
  'Cam Balkon (Katlanır / Isıcamlı)',
  'Geniş Teras / Veranda',
  'Görüntülü Diyafon / İntercom',
  'Fiber İnternet Altyapısı',
  'Merkezi Uydu & TV Sistemi',
  'Yangın & Duman Alarmı',
  'Gaz Kaçağı Dedektörü',
  'Hırsız Alarmı',
  'Klima / Klima Tesisatı',
  'Eşyalı / Tam Mobilyalı',
  'Beyaz Eşyalı',
  'Özel Sauna (Daire İçi)',
  'Özel Türk Hamamı (Daire İçi)',
];

export const EXTERIOR_OPTIONS = [
  '7/24 Fiziki Güvenlik Görevlisi',
  '24 Saat Güvenlik Kamera Sistemi (CCTV)',
  'Plaka Tanıma & Kartlı Araç Girişi',
  'Şifreli / Kartlı Bina Girişi',
  'Apartman Görevlisi / Kapıcı',
  'Çift Asansör',
  'Sedye & Yük Asansörü',
  'Açık Yüzme Havuzu',
  'Kapalı Isıtmalı Yüzme Havuzu',
  'Çocuk Yüzme Havuzu',
  'Fitness & Spor Salonu',
  'Sauna & Türk Hamamı',
  'Buhar Odası & Spa',
  'Çocuk Oyun Parkı',
  'Kapalı Çocuk Kulübü / Oyun Alanı',
  'Kamelya & Çardak Dinlenme Alanları',
  'Barbekü / Mangal Alanı',
  'Yürüyüş & Koşu Parkuru',
  'Basketbol Sahası',
  'Futbol Sahası (Halı Saha)',
  'Tenis Kortu',
  'Tam Beslemeli Jeneratör (Daireleri de Besleyen)',
  'Su Deposu & Hidrofor',
  'Isı Yalıtımı (Mantolama)',
  'Ses Yalıtımı',
  'Yangın Merdiveni & Sprinkler Yangın Söndürme',
  'Peyzaj & Otomatik Bahçe Sulama',
  'Ortak Toplantı & Taziye Salonu',
];

export const NEIGHBORHOOD_OPTIONS = [
  'Alışveriş Merkezi (AVM)',
  'Zincir Marketler (BİM, A101, Şok, Migros vb.)',
  'Cami',
  'Semt Pazarı',
  'İlkokul - Ortaokul',
  'Lise & Kolejler',
  'Üniversite Kampüsü',
  'Şehir Hastanesi',
  'Devlet Hastanesi & Sağlık Ocağı',
  'Özel Hastane & Klinikler',
  'Eczane',
  'Park & Yeşil Alan / Millet Bahçesi',
  'Spor Salonu & Kompleksi',
  'Banka Şubeleri & ATM',
  'Restoran & Kafeler',
  'Polis Merkezi & Karakol',
  'Belediye & Kaymakamlık',
  'Kültür & Sanat Merkezi',
];

export const TRANSPORTATION_OPTIONS = [
  'Tramvay Durağına Yakın',
  'Otobüs & Dolmuş Durağı Önünde',
  'Ana Arter & Çevre Yolu Bağlantısı',
  'Havalimanına Yakın',
  'Tren Garı / YHT',
  'Şehirlerarası Otobüs Terminali',
  'Cadde Üzerinde',
  'Taksi Durağı',
];

export const VIEW_OPTIONS = [
  'Erciyes Dağı Manzarası',
  'Panoramik Şehir Manzarası',
  'Doğa & Yeşil Alan Manzarası',
  'Park & Bahçe Manzarası',
  'Cadde & Sokak Manzarası',
  'Havuz Manzarası',
  'Göl / Baraj Manzarası',
];

export const DISABLED_OPTIONS = [
  'Düz Ayak Bina Girişi (Basamaksız)',
  'Engelli Rampası',
  'Geniş Asansör (Tekerlekli Sandalye Uyumlu)',
  'Geniş Koridor ve Kapılar',
  'Engelli Otopark Yeri',
  'Engelli / Yaşlı Banyo Tutamakları',
];

// Interactive Chip / Tag Selector with Search & Category Filter
function FeatureSelector({
  title,
  icon,
  options,
  value,
  onChange,
  colorScheme = 'rose',
}: {
  title: string;
  icon: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  colorScheme?: 'rose' | 'amber' | 'emerald' | 'blue';
}) {
  const [search, setSearch] = useState('');
  const selectedList = useMemo(
    () => (value ? value.split(',').map((s) => s.trim()).filter(Boolean) : []),
    [value]
  );

  const filteredOptions = useMemo(() => {
    if (!search.trim()) return options;
    return options.filter((o) => o.toLowerCase().includes(search.toLowerCase()));
  }, [options, search]);

  const toggle = (opt: string) => {
    if (selectedList.includes(opt)) {
      onChange(selectedList.filter((s) => s !== opt).join(', '));
    } else {
      onChange([...selectedList, opt].join(', '));
    }
  };

  const selectAll = () => {
    const combined = Array.from(new Set([...selectedList, ...filteredOptions]));
    onChange(combined.join(', '));
  };

  const clearAll = () => {
    onChange('');
  };

  return (
    <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-600/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <span className="material-symbols-outlined text-[18px]">{icon}</span>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">{title}</h4>
            <p className="text-xs text-zinc-500">
              {selectedList.length} / {options.length} özellik seçildi
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder={`${title} içinde ara...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-zinc-900 border border-zinc-700/80 rounded-lg px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500 w-44"
          />
          <button
            type="button"
            onClick={selectAll}
            className="text-[11px] text-zinc-400 hover:text-white px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 transition-colors"
          >
            Tümünü Seç
          </button>
          {selectedList.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-[11px] text-rose-400 hover:text-rose-300 px-2 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 transition-colors"
            >
              Temizle
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto pr-1">
        {filteredOptions.map((opt) => {
          const isSelected = selectedList.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium flex items-center gap-1.5 transition-all text-left ${
                isSelected
                  ? 'bg-rose-600/20 border-rose-500 text-rose-200 shadow-sm shadow-rose-600/10'
                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[14px] ${
                  isSelected ? 'text-rose-400' : 'text-zinc-600'
                }`}
              >
                {isSelected ? 'check_circle' : 'add_circle'}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
        {filteredOptions.length === 0 && (
          <p className="text-xs text-zinc-500 py-3">Aramanıza uygun özellik bulunamadı.</p>
        )}
      </div>
    </div>
  );
}

interface PropertyFormProps {
  initialData?: any;
  propertyId?: string;
  mode?: 'create' | 'edit';
}

export default function PropertyForm({ initialData, propertyId, mode = 'create' }: PropertyFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeTab, setActiveTab] = useState<'genel' | 'yapisal' | 'tapu' | 'ic_ozellikler' | 'dis_ozellikler' | 'medya'>('genel');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>(
    initialData?.images?.map((i: any) => i.url) || (initialData?.coverImage ? [initialData.coverImage] : [])
  );

  // Form Fields
  const [type, setType] = useState(initialData?.type || 'Konut');
  const [status, setStatus] = useState(initialData?.status || 'Satılık');
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [price, setPrice] = useState(initialData?.price ? String(initialData.price) : '');
  const [currency, setCurrency] = useState(initialData?.currency || 'TRY');
  const [fromWho, setFromWho] = useState(initialData?.fromWho || 'Emlak Ofisinden (Yetkili)');
  const [location, setLocation] = useState(initialData?.location || '');
  const [mapLocation, setMapLocation] = useState(initialData?.mapLocation || '');

  // Yapısal
  const [bedrooms, setBedrooms] = useState(initialData?.bedrooms || '3+1');
  const [bathrooms, setBathrooms] = useState(initialData?.bathrooms ? String(initialData.bathrooms) : '2');
  const [area, setArea] = useState(initialData?.area ? String(initialData.area) : '');
  const [netArea, setNetArea] = useState(initialData?.netArea ? String(initialData.netArea) : '');
  const [floorNumber, setFloorNumber] = useState(initialData?.floorNumber || '');
  const [totalFloors, setTotalFloors] = useState(initialData?.totalFloors || '');
  const [balcony, setBalcony] = useState(initialData?.balcony || '');
  const [buildingAge, setBuildingAge] = useState(initialData?.buildingAge || '0 (Sıfır Bina)');
  const [buildingCondition, setBuildingCondition] = useState(initialData?.buildingCondition || 'Sıfır');
  const [heating, setHeating] = useState(initialData?.heating || 'Bireysel Kombi (Doğalgaz)');
  const [kitchen, setKitchen] = useState(initialData?.kitchen || 'Kapalı (Ayrı) Mutfak');
  const [parking, setParking] = useState(initialData?.parking || 'Kapalı Otopark (Tahsisli)');
  const [facade, setFacade] = useState(initialData?.facade || '');

  // Tapu & Finans (Kullanıcının özellikle istediği Kooperatif, Kat Mülkiyeti vs.)
  const [titleStatus, setTitleStatus] = useState(initialData?.titleStatus || 'Kat Mülkiyeti (İskanlı)');
  const [usageStatus, setUsageStatus] = useState(initialData?.usageStatus || 'Boş (Hemen Taşınmaya Uygun)');
  const [isCreditEligible, setIsCreditEligible] = useState(initialData ? initialData.isCreditEligible : true);
  const [isExchangeable, setIsExchangeable] = useState(initialData ? initialData.isExchangeable : false);
  const [hasVerifiedTitle, setHasVerifiedTitle] = useState(initialData ? initialData.hasVerifiedTitle : true);
  const [isExclusive, setIsExclusive] = useState(initialData ? initialData.isExclusive : false);
  const [inComplex, setInComplex] = useState(initialData ? initialData.inComplex : false);
  const [dues, setDues] = useState(initialData?.dues ? String(initialData.dues) : '');
  const [deposit, setDeposit] = useState(initialData?.deposit ? String(initialData.deposit) : '');

  // Detay Özellikler
  const [interiorFeatures, setInteriorFeatures] = useState(initialData?.interiorFeatures || '');
  const [exteriorFeatures, setExteriorFeatures] = useState(initialData?.exteriorFeatures || '');
  const [neighborhoodFeatures, setNeighborhoodFeatures] = useState(initialData?.neighborhoodFeatures || '');
  const [transportation, setTransportation] = useState(initialData?.transportation || '');
  const [viewFeatures, setViewFeatures] = useState(initialData?.viewFeatures || '');
  const [suitableForDisabled, setSuitableForDisabled] = useState(initialData?.suitableForDisabled || '');

  // Medya
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string>(initialData?.videoUrl || '');
  const [tour3DUrl, setTour3DUrl] = useState(initialData?.tour3DUrl || '');

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    setSelectedFiles((prev) => [...prev, ...files]);
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviewImages((prev) => [...prev, ...urls]);
  }

  function removeImage(index: number) {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError('');
    setSuccess('');

    if (!title.trim()) {
      setError('Lütfen bir ilan başlığı girin.');
      setActiveTab('genel');
      return;
    }
    if (!price || Number(price) <= 0) {
      setError('Lütfen geçerli bir fiyat girin.');
      setActiveTab('genel');
      return;
    }
    if (!location.trim()) {
      setError('Lütfen konum / adres bilgisi girin.');
      setActiveTab('genel');
      return;
    }

    const fd = new FormData();
    fd.append('title', title);
    fd.append('description', description);
    fd.append('price', price);
    fd.append('currency', currency);
    fd.append('fromWho', fromWho);
    fd.append('location', location);
    fd.append('mapLocation', mapLocation);
    fd.append('status', status);
    fd.append('type', type);

    fd.append('bedrooms', bedrooms);
    fd.append('bathrooms', bathrooms);
    fd.append('area', area);
    fd.append('netArea', netArea);
    fd.append('floorNumber', floorNumber);
    fd.append('totalFloors', totalFloors);
    fd.append('balcony', balcony);
    fd.append('buildingAge', buildingAge);
    fd.append('buildingCondition', buildingCondition);
    fd.append('heating', heating);
    fd.append('kitchen', kitchen);
    fd.append('parking', parking);
    fd.append('facade', facade);

    fd.append('titleStatus', titleStatus);
    fd.append('usageStatus', usageStatus);
    fd.append('dues', dues);
    fd.append('deposit', deposit);

    if (isCreditEligible) fd.append('isCreditEligible', 'on');
    if (isExchangeable) fd.append('isExchangeable', 'on');
    if (hasVerifiedTitle) fd.append('hasVerifiedTitle', 'on');
    if (isExclusive) fd.append('isExclusive', 'on');
    if (inComplex) fd.append('inComplex', 'on');

    fd.append('interiorFeatures', interiorFeatures);
    fd.append('exteriorFeatures', exteriorFeatures);
    fd.append('neighborhoodFeatures', neighborhoodFeatures);
    fd.append('transportation', transportation);
    fd.append('viewFeatures', viewFeatures);
    fd.append('suitableForDisabled', suitableForDisabled);

    if (tour3DUrl) fd.append('tour3DUrl', tour3DUrl);
    if (videoFile) fd.append('videoFile', videoFile);

    for (const file of selectedFiles) {
      fd.append('images', file);
    }

    startTransition(async () => {
      try {
        const { addProperty, updateProperty } = await import('@/app/actions/property');
        let res: { success?: boolean; error?: string };

        if (mode === 'edit' && propertyId) {
          res = await updateProperty(propertyId, fd);
        } else {
          res = await addProperty(fd);
        }

        if (res?.error) {
          setError(res.error);
        } else {
          setSuccess(mode === 'edit' ? 'İlan başarıyla güncellendi!' : 'İlan başarıyla oluşturuldu!');
          setTimeout(() => {
            router.push('/admin');
            router.refresh();
          }, 1000);
        }
      } catch (err: unknown) {
        console.error('Submit error:', err);
        setError(err instanceof Error ? err.message : 'Bir hata oluştu.');
      }
    });
  }

  const TABS = [
    { id: 'genel', label: '1. Temel & Konum', icon: 'info' },
    { id: 'yapisal', label: '2. Daire & Bina', icon: 'apartment' },
    { id: 'tapu', label: '3. Tapu & Kooperatif', icon: 'verified' },
    { id: 'ic_ozellikler', label: '4. İç Özellikler', icon: 'chair' },
    { id: 'dis_ozellikler', label: '5. Dış & Muhit', icon: 'nature_people' },
    { id: 'medya', label: '6. Fotoğraf & Medya', icon: 'photo_library' },
  ] as const;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 hover:border-white/20 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              {mode === 'edit' ? 'İlanı Düzenle' : 'Yeni Detaylı İlan Ekle'}
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                Lüks & Tam Donanım
              </span>
            </h1>
            <p className="text-zinc-500 text-xs mt-0.5">
              Kat mülkiyeti, kooperatif hissesi ve tüm iç/dış daire özellikleriyle eksiksiz ilan kartı
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="px-4 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-300 text-sm font-medium transition-colors"
          >
            İptal
          </Link>
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleSubmit()}
            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white px-5 py-2 rounded-lg font-semibold text-sm transition-colors shadow-lg shadow-rose-600/20"
          >
            {isPending ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Kaydediliyor...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">check</span>
                {mode === 'edit' ? 'Değişiklikleri Kaydet' : 'İlanı Yayınla'}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-sm flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[20px]">error</span>
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span>{success}</span>
        </div>
      )}

      {/* Category Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/20'
                  : 'bg-zinc-900/90 text-zinc-400 border-white/10 hover:border-zinc-700 hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Tab Container */}
      <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
        {/* ── TAB 1: GENEL & KONUM ── */}
        {activeTab === 'genel' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-400 text-[20px]">info</span>
                Temel İlan Bilgileri & Konum
              </h2>
              <p className="text-xs text-zinc-500 mt-1">İlan başlığı, satış türü, fiyatı ve harita konumu</p>
            </div>

            {/* İlan Durumu (Satılık, Kiralık, Devren) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                İlan Durumu <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStatus(opt.value)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      status === opt.value
                        ? 'border-rose-500 bg-rose-500/10 text-white shadow-sm'
                        : 'border-zinc-800 bg-zinc-950/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="material-symbols-outlined text-[20px] text-rose-400">{opt.icon}</span>
                      {status === opt.value && (
                        <span className="material-symbols-outlined text-rose-400 text-[18px]">check</span>
                      )}
                    </div>
                    <div className="font-semibold text-sm text-white">{opt.label}</div>
                    <div className="text-[11px] text-zinc-500 line-clamp-1">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Mülk Tipi */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Gayrimenkul Türü <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {PROPERTY_TYPES.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setType(opt.value)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      type === opt.value
                        ? 'border-rose-500 bg-rose-500/10 text-white shadow-sm'
                        : 'border-zinc-800 bg-zinc-950/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="material-symbols-outlined text-[20px] text-rose-400">{opt.icon}</span>
                      {type === opt.value && (
                        <span className="material-symbols-outlined text-rose-400 text-[18px]">check</span>
                      )}
                    </div>
                    <div className="font-semibold text-sm text-white">{opt.label}</div>
                    <div className="text-[11px] text-zinc-500 line-clamp-1">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* İlan Başlığı & Kimden */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  İlan Başlığı <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={120}
                  placeholder="Örn: Melikgazi Alpaslan'da Lüks 4+1 Sıfır Daire, Erciyes Manzaralı"
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Kimden</label>
                <select
                  value={fromWho}
                  onChange={(e) => setFromWho(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {FROM_WHO_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Fiyat & Para Birimi */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Fiyat <span className="text-rose-500">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Örn: 6500000"
                    className="flex-1 bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none text-sm"
                  />
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-28 bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none cursor-pointer"
                  >
                    <option value="TRY">₺ TL</option>
                    <option value="USD">$ USD</option>
                    <option value="EUR">€ EUR</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Önizleme Fiyatı
                </label>
                <div className="bg-zinc-950/70 border border-zinc-800 rounded-xl px-4 py-2.5 text-rose-400 font-bold text-sm">
                  {price ? `${Number(price).toLocaleString('tr-TR')} ${currency}` : '0 ₺'}
                </div>
              </div>
            </div>

            {/* Açıklama */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Detaylı Açıklama
              </label>
              <textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Gayrimenkulün tüm detaylarını, kat ve cephe özelliklerini, ulaşım ve muhit avantajlarını yazın..."
                className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none text-sm resize-none"
              />
            </div>

            {/* Konum & Harita */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Konum (İl / İlçe / Mahalle) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Örn: Alpaslan Mah., Melikgazi, Kayseri"
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none text-sm"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-zinc-300">
                    Haritada Noktasal Konum Seçin
                  </label>
                  {mapLocation && (
                    <span className="text-[11px] text-rose-400 font-mono">
                      Koordinat: {mapLocation}
                    </span>
                  )}
                </div>
                <MapPicker
                  onLocationSelect={(lat, lng) => {
                    setMapLocation(`${lat},${lng}`);
                  }}
                  initialLat={mapLocation ? parseFloat(mapLocation.split(',')[0]) : undefined}
                  initialLng={mapLocation ? parseFloat(mapLocation.split(',')[1]) : undefined}
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('yapisal')}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
              >
                İleri: Daire & Bina Bilgileri
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* ── TAB 2: DAİRE & BİNA YAPISAL ÖLÇÜLERİ ── */}
        {activeTab === 'yapisal' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-400 text-[20px]">apartment</span>
                Daire ve Bina Yapısal Özellikleri
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Oda sayısı, alan (m²), kat bilgisi, ısıtma, mutfak ve otopark bilgileri
              </p>
            </div>

            {/* Alanlar, Oda ve Banyo */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Brüt Alan (m²) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Örn: 185"
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Net Alan (m²)
                </label>
                <input
                  type="number"
                  min="0"
                  value={netArea}
                  onChange={(e) => setNetArea(e.target.value)}
                  placeholder="Örn: 160"
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Oda Sayısı <span className="text-rose-500">*</span>
                </label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {BEDROOMS_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Banyo Sayısı
                </label>
                <select
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {['1', '2', '3', '4', '5+'].map((num) => (
                    <option key={num} value={num}>
                      {num} Banyo
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Kat Bilgileri & Balkon */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Bulunduğu Kat
                </label>
                <select
                  value={floorNumber}
                  onChange={(e) => setFloorNumber(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {FLOOR_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f || 'Seçiniz...'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Binadaki Toplam Kat
                </label>
                <select
                  value={totalFloors}
                  onChange={(e) => setTotalFloors(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {TOTAL_FLOOR_OPTIONS.map((tf) => (
                    <option key={tf} value={tf}>
                      {tf || 'Seçiniz...'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Balkon Durumu
                </label>
                <select
                  value={balcony}
                  onChange={(e) => setBalcony(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {BALCONY_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b || 'Seçiniz...'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bina Yaşı, Durumu & Isıtma */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Bina Yaşı
                </label>
                <select
                  value={buildingAge}
                  onChange={(e) => setBuildingAge(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {BUILDING_AGE_OPTIONS.map((a) => (
                    <option key={a} value={a}>
                      {a || 'Seçiniz...'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Yapı Durumu
                </label>
                <select
                  value={buildingCondition}
                  onChange={(e) => setBuildingCondition(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {['Sıfır', 'İkinci El', 'Yapım Aşamasında / Projeden', 'Tarihi Eser', 'Komple Yenilenmiş'].map(
                    (cond) => (
                      <option key={cond} value={cond}>
                        {cond}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Isıtma Tipi
                </label>
                <select
                  value={heating}
                  onChange={(e) => setHeating(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {HEATING_OPTIONS.map((h) => (
                    <option key={h} value={h}>
                      {h || 'Seçiniz...'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mutfak, Otopark & Cephe */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Mutfak Tipi
                </label>
                <select
                  value={kitchen}
                  onChange={(e) => setKitchen(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {KITCHEN_OPTIONS.map((k) => (
                    <option key={k} value={k}>
                      {k || 'Seçiniz...'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Otopark Durumu
                </label>
                <select
                  value={parking}
                  onChange={(e) => setParking(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  {PARKING_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p || 'Seçiniz...'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Cephe Yönü
                </label>
                <select
                  value={facade}
                  onChange={(e) => setFacade(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none cursor-pointer"
                >
                  <option value="">Seçiniz...</option>
                  {FACADE_OPTIONS.map((fc) => (
                    <option key={fc} value={fc}>
                      {fc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('genel')}
                className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-zinc-800"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Geri
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tapu')}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
              >
                İleri: Tapu & Kooperatif
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* ── TAB 3: TAPU, KOOPERATİF & FİNANSAL DURUM ── */}
        {activeTab === 'tapu' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-400 text-[20px]">verified</span>
                Tapu, Hukuki Durum ve Finansal Detaylar
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Kat mülkiyeti, kooperatif hissesi, kullanım durumu, takas ve kredi uygunluğu
              </p>
            </div>

            {/* Tapu Durumu Seçimi (Büyük Seçim Kartları) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                Tapu Durumu (Örn: Kat Mülkiyeti, Kooperatif Hisseli, Kat İrtifakı vb.)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TITLE_OPTIONS.filter(Boolean).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTitleStatus(t)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                      titleStatus === t
                        ? 'border-rose-500 bg-rose-500/15 text-white ring-1 ring-rose-500/30'
                        : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          titleStatus === t ? 'text-rose-400' : 'text-zinc-600'
                        }`}
                      >
                        {t.includes('Kooperatif')
                          ? 'groups'
                          : t.includes('Mülkiyet')
                          ? 'verified'
                          : t.includes('İrtifak')
                          ? 'home'
                          : 'description'}
                      </span>
                      <span className="text-xs font-semibold">{t}</span>
                    </div>
                    {titleStatus === t && (
                      <span className="material-symbols-outlined text-rose-400 text-[18px]">check_circle</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Kullanım Durumu */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-2">
                Mülkün Mevcut Kullanım Durumu
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {USAGE_OPTIONS.filter(Boolean).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUsageStatus(u)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                      usageStatus === u
                        ? 'border-amber-500 bg-amber-500/10 text-white ring-1 ring-amber-500/30'
                        : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <span className="text-xs font-semibold">{u}</span>
                    {usageStatus === u && (
                      <span className="material-symbols-outlined text-amber-400 text-[18px]">check_circle</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Kredi & Takas & Rozetler */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Finansal & Hukuki Onaylar
                </h4>

                <label className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-900 cursor-pointer border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-emerald-400 text-[20px]">
                      account_balance
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">Krediye Uygun</div>
                      <div className="text-[11px] text-zinc-500">Konut / İş yeri kredisi çekilebilir</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={isCreditEligible}
                    onChange={(e) => setIsCreditEligible(e.target.checked)}
                    className="w-4 h-4 accent-rose-500 rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-900 cursor-pointer border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-blue-400 text-[20px]">swap_horiz</span>
                    <div>
                      <div className="text-xs font-semibold text-white">Takasa Açık</div>
                      <div className="text-[11px] text-zinc-500">Araç veya gayrimenkul takası değerlendirilir</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={isExchangeable}
                    onChange={(e) => setIsExchangeable(e.target.checked)}
                    className="w-4 h-4 accent-rose-500 rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-900 cursor-pointer border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-rose-400 text-[20px]">verified</span>
                    <div>
                      <div className="text-xs font-semibold text-white">Doğrulanmış Tapu Rozeti</div>
                      <div className="text-[11px] text-zinc-500">Tapu kaydı ofisimizce kontrol edilmiştir</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={hasVerifiedTitle}
                    onChange={(e) => setHasVerifiedTitle(e.target.checked)}
                    className="w-4 h-4 accent-rose-500 rounded"
                  />
                </label>
              </div>

              <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Portföy & Aidat Bilgileri
                </h4>

                <label className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-900 cursor-pointer border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-amber-400 text-[20px]">
                      workspace_premium
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">Tek Yetkili Portföy</div>
                      <div className="text-[11px] text-zinc-500">Üçüzler Emlak münhasır satış sözleşmeli</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={isExclusive}
                    onChange={(e) => setIsExclusive(e.target.checked)}
                    className="w-4 h-4 accent-rose-500 rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-900 cursor-pointer border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-cyan-400 text-[20px]">
                      holiday_village
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">Site / Tesis İçerisinde</div>
                      <div className="text-[11px] text-zinc-500">Kapalı site veya rezidans konseptinde</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={inComplex}
                    onChange={(e) => setInComplex(e.target.checked)}
                    className="w-4 h-4 accent-rose-500 rounded"
                  />
                </label>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Aylık Aidat (TL)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={dues}
                      onChange={(e) => setDues(e.target.value)}
                      placeholder="Örn: 750"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1.5 text-white text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Depozito (Kiralık için)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={deposit}
                      onChange={(e) => setDeposit(e.target.value)}
                      placeholder="Örn: 25000"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1.5 text-white text-xs focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('yapisal')}
                className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-zinc-800"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Geri
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ic_ozellikler')}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
              >
                İleri: İç Özellikler (Tüm Liste)
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* ── TAB 4: İÇ ÖZELLİKLER (KULLANICININ İSTEDİĞİ TÜM DETAYLAR) ── */}
        {activeTab === 'ic_ozellikler' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-400 text-[20px]">chair</span>
                Daire İçi Tüm Donanım ve Özellikler
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Bir dairede olabilecek tüm iç nitelikleri tek tıkla seçin veya arama kutusundan hızlıca ekleyin
              </p>
            </div>

            <FeatureSelector
              title="Daire İçi Özellikler"
              icon="meeting_room"
              options={INTERIOR_OPTIONS}
              value={interiorFeatures}
              onChange={setInteriorFeatures}
              colorScheme="rose"
            />

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('tapu')}
                className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-zinc-800"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Geri
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('dis_ozellikler')}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
              >
                İleri: Dış, Site, Muhit & Manzara
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* ── TAB 5: DIŞ, SİTE, MUHİT, ULAŞIM, MANZARA ── */}
        {activeTab === 'dis_ozellikler' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-400 text-[20px]">nature_people</span>
                Site, Çevre, Ulaşım ve Manzara Özellikleri
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Ortak sosyal alanlar, muhit avantajları, ulaşım imkanları ve manzara türleri
              </p>
            </div>

            <FeatureSelector
              title="Dış & Site Özellikleri (Sosyal Tesisler, Güvenlik vb.)"
              icon="pool"
              options={EXTERIOR_OPTIONS}
              value={exteriorFeatures}
              onChange={setExteriorFeatures}
            />

            <FeatureSelector
              title="Muhit / Çevre Olanakları (AVM, Okul, Cami, Hastane vb.)"
              icon="local_convenience_store"
              options={NEIGHBORHOOD_OPTIONS}
              value={neighborhoodFeatures}
              onChange={setNeighborhoodFeatures}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FeatureSelector
                title="Ulaşım İmkanları"
                icon="tram"
                options={TRANSPORTATION_OPTIONS}
                value={transportation}
                onChange={setTransportation}
              />

              <FeatureSelector
                title="Manzara Özellikleri"
                icon="panorama"
                options={VIEW_OPTIONS}
                value={viewFeatures}
                onChange={setViewFeatures}
              />
            </div>

            <FeatureSelector
              title="Engelliye ve Yaşlıya Uygunluk"
              icon="accessible"
              options={DISABLED_OPTIONS}
              value={suitableForDisabled}
              onChange={setSuitableForDisabled}
            />

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('ic_ozellikler')}
                className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-zinc-800"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Geri
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('medya')}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
              >
                İleri: Fotoğraf & Medya
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* ── TAB 6: FOTOĞRAFLAR, VİDEO & 3D SANAL TUR ── */}
        {activeTab === 'medya' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-400 text-[20px]">photo_library</span>
                Fotoğraflar, Tanıtım Videosu & 3D Sanal Tur
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                İlanınızın görsellerini yükleyin ve sanal tur bağlantısını ekleyin
              </p>
            </div>

            {/* Fotoğraf Yükleme Alanı */}
            <div className="space-y-3">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-zinc-700 hover:border-rose-500/60 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all bg-zinc-950/40 hover:bg-zinc-950/80 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-zinc-800 group-hover:bg-rose-600/10 border border-white/5 group-hover:border-rose-500/30 flex items-center justify-center mb-3 transition-colors">
                  <span className="material-symbols-outlined text-[30px] text-zinc-400 group-hover:text-rose-400 transition-colors">
                    add_photo_alternate
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">Fotoğraf Yüklemek İçin Tıklayın</p>
                <p className="text-xs text-zinc-500 mt-1">Birden fazla yüksek çözünürlüklü fotoğraf seçebilirsiniz (İlk görsel kapak yapılır)</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              {previewImages.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-zinc-400">
                      Yüklü Fotoğraflar ({previewImages.length})
                    </span>
                    <span className="text-[11px] text-zinc-500">İlk fotoğraf kapak görselidir</span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {previewImages.map((img, i) => (
                      <div
                        key={i}
                        className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-zinc-950"
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        {i === 0 && (
                          <span className="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow">
                            KAPAK
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(i)}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 hover:bg-rose-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Video & 3D Tur */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-rose-400 text-[20px]">videocam</span>
                  <div>
                    <h4 className="text-xs font-bold text-white">Tanıtım Videosu (İsteğe Bağlı)</h4>
                    <p className="text-[11px] text-zinc-500">MP4 veya WebM formatında video yükleyin</p>
                  </div>
                </div>

                <label className="border border-dashed border-zinc-700 hover:border-zinc-500 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer text-center block bg-zinc-900/50">
                  <span className="material-symbols-outlined text-zinc-500 text-[24px] mb-1">
                    video_file
                  </span>
                  <span className="text-xs text-zinc-300">
                    {videoFile ? videoFile.name : videoPreview ? 'Video mevcut (değiştirmek için tıklayın)' : 'Video seçin'}
                  </span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setVideoFile(file);
                        setVideoPreview(URL.createObjectURL(file));
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-cyan-400 text-[20px]">view_in_ar</span>
                  <div>
                    <h4 className="text-xs font-bold text-white">3D Sanal Tur Bağlantısı</h4>
                    <p className="text-[11px] text-zinc-500">Matterport, Kuula veya 360 Tur iframe URL</p>
                  </div>
                </div>

                <input
                  type="url"
                  value={tour3DUrl}
                  onChange={(e) => setTour3DUrl(e.target.value)}
                  placeholder="Örn: https://my.matterport.com/show/?m=..."
                  className="w-full bg-zinc-900 border border-zinc-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-white placeholder-zinc-600 focus:outline-none text-xs"
                />
              </div>
            </div>

            {/* İlan Özeti Kartı */}
            <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 text-xs">
              <h4 className="font-semibold text-white mb-2 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-rose-400 text-[16px]">summarize</span>
                İlan Yayın Önizleme Özeti
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-zinc-400">
                <div>
                  <span className="text-zinc-600">Durum:</span> <span className="text-zinc-200">{status}</span>
                </div>
                <div>
                  <span className="text-zinc-600">Tür:</span> <span className="text-zinc-200">{type}</span>
                </div>
                <div>
                  <span className="text-zinc-600">Fiyat:</span>{' '}
                  <span className="text-rose-400 font-bold">
                    {price ? `${Number(price).toLocaleString('tr-TR')} ${currency}` : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-600">Tapu:</span> <span className="text-zinc-200">{titleStatus || '—'}</span>
                </div>
                <div>
                  <span className="text-zinc-600">Oda:</span> <span className="text-zinc-200">{bedrooms}</span>
                </div>
                <div>
                  <span className="text-zinc-600">Alan:</span>{' '}
                  <span className="text-zinc-200">{area ? `${area} m²` : '—'}</span>
                </div>
                <div>
                  <span className="text-zinc-600">Kat:</span> <span className="text-zinc-200">{floorNumber || '—'}</span>
                </div>
                <div>
                  <span className="text-zinc-600">Fotoğraflar:</span>{' '}
                  <span className="text-emerald-400 font-bold">{previewImages.length} adet</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('dis_ozellikler')}
                className="flex items-center gap-2 text-zinc-400 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-zinc-800"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Geri
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={() => handleSubmit()}
                className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-xl shadow-rose-600/30"
              >
                {isPending ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Kaydediliyor...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[20px]">check</span>
                    {mode === 'edit' ? 'Değişiklikleri Kaydet' : 'İlanı Yayınla'}
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

