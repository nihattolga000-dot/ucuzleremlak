import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import PropertyTabs from '@/components/PropertyTabs';
import PropertyGallery from '@/components/PropertyGallery';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({ where: { id } });
  return {
    title: property ? `${property.title} | Üçüzler Emlak` : 'İlan Detayı | Üçüzler Emlak',
    description: property ? property.description.substring(0, 155) : 'Üçüzler Emlak güvencesiyle satılık / kiralık lüks gayrimenkul detayları.',
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🏠</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">İlan Bulunamadı</h1>
          <p className="text-gray-500 mb-6">Bu ilan mevcut değil veya kaldırılmış olabilir.</p>
          <Link href="/" className="bg-[#0059ab] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [
    ...(property.coverImage ? [property.coverImage] : []),
    ...property.images.map(i => i.url).filter(u => u !== property.coverImage),
  ];

  const currencySymbol = property.currency === 'TRY' ? 'TL' : property.currency === 'USD' ? '$' : '€';

  return (
    <div className="min-h-screen bg-white font-sans text-sm text-[#333]">

      {/* Navbar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-[#0059ab] uppercase tracking-tight text-lg">Üçüzler Emlak</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#0059ab] transition-colors">Bana Özel</Link>
            <Link href="/" className="hover:text-[#0059ab] transition-colors">İlan Ver</Link>
          </nav>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="border-b border-[#e5e5e5] bg-[#f8f8f8]">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex items-center gap-2 text-xs text-[#0059ab]">
          <Link href="/" className="hover:underline">Emlak</Link>
          <span className="text-gray-400">›</span>
          <Link href="/" className="hover:underline">{property.type}</Link>
          <span className="text-gray-400">›</span>
          <Link href="/" className="hover:underline">{property.status}</Link>
          <span className="text-gray-400">›</span>
          <span className="text-gray-600">{property.location}</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-4">

        {/* Title and Top Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-4">
          <h1 className="text-xl font-normal text-[#333] uppercase w-full md:w-3/4 leading-tight mb-3 md:mb-0">
            {property.title}
          </h1>
          <div className="flex items-center gap-4 text-[#0059ab] text-xs font-medium shrink-0">
            <button className="flex items-center gap-1 hover:underline">
              <span className="material-symbols-outlined text-[16px] text-[#999]">star</span> Favorilerime Ekle
            </button>
            <button className="flex items-center gap-1 hover:underline">
              <span className="material-symbols-outlined text-[16px] text-[#999]">print</span> Yazdır
            </button>
            <div className="flex items-center gap-1">
              <span className="w-5 h-5 bg-[#3b5998] text-white flex items-center justify-center rounded-sm cursor-pointer font-bold text-xs">f</span>
              <span className="w-5 h-5 bg-black text-white flex items-center justify-center rounded-sm cursor-pointer font-bold text-xs">X</span>
              <span className="w-5 h-5 bg-[#999] text-white flex items-center justify-center rounded-sm cursor-pointer material-symbols-outlined text-[14px]">mail</span>
            </div>
          </div>
        </div>

        {/* Top Content */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">

          {/* Left: Gallery */}
          <PropertyGallery images={allImages} title={property.title} />

          {/* Middle: Details Table */}
          <div className="w-full lg:flex-1 pl-0 lg:pl-2">
            <div className="text-2xl font-bold text-[#21498a] mb-1">
              {property.price.toLocaleString('tr-TR')} {currencySymbol}
            </div>
            <div className="flex items-center gap-1 mb-4">
              <a href="#" className="text-[#0059ab] text-sm font-semibold hover:underline cursor-pointer">
                {property.location}
              </a>
            </div>

            <div className="w-full border-t border-[#e5e5e5] text-xs">
              {[
                { label: 'İlan No', value: <span className="text-[#cc0000] font-bold">{property.propertyNo.split('-')[0]}</span> },
                { label: 'İlan Tarihi', value: new Date(property.createdAt).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' }) },
                { label: 'Durumu', value: property.status },
                { label: 'Türü', value: property.type },
                { label: 'm²', value: property.area > 0 ? property.area : 'Belirtilmemiş' },
                { label: 'Bina Yaşı', value: property.buildingAge || 'Sıfır' },
                { label: 'Oda Sayısı', value: property.bedrooms || '0' },
                { label: 'Isıtma', value: property.heating || 'Yok' },
                { label: 'Yapının Durumu', value: property.buildingCondition || 'Sıfır' },
                { label: 'Tapu Durumu', value: property.titleStatus || 'Kat Mülkiyetli' },
                { label: 'Kimden', value: <span className="text-[#cc0000]">{property.agentName !== 'Mustafa AÇIKYÜREK' ? 'Emlak Ofisinden' : 'Sahibinden'}</span> },
              ].map((row, i) => (
                <div key={i} className="flex border-b border-[#e5e5e5] py-1.5 hover:bg-[#f9f9f9]">
                  <div className="w-[140px] font-bold text-[#333] shrink-0">{row.label}</div>
                  <div className="text-[#333]">{row.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-1 text-[#0059ab] text-xs hover:underline cursor-pointer">
              <span className="material-symbols-outlined text-[14px]">flag</span> İlan İle İlgili Şikayetim Var
            </div>
          </div>

          {/* Right: Contact Card */}
          <div className="w-full lg:w-[260px] shrink-0 flex flex-col gap-4">

            <div className="border border-[#e5e5e5] bg-white shadow-sm">
              <div className="p-4 bg-[#f8f8f8] border-b border-[#e5e5e5]">
                <div className="font-bold text-[#333] text-base">{property.agentName}</div>
                <div className="text-xs text-[#999] mt-1">Hesap açma tarihi: Eylül 2022</div>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <div className="flex justify-between items-center bg-white border border-[#ccc] p-2">
                  <span className="text-[#666] text-sm font-semibold">Cep</span>
                  <span className="font-bold text-[#333] text-sm tracking-tight">
                    {property.agentPhone || '0 (541) 179 49 49'}
                  </span>
                </div>
                <button className="flex items-center justify-center gap-2 text-[#0059ab] text-sm font-semibold hover:underline mt-1 bg-transparent border-0">
                  <span className="material-symbols-outlined text-[18px]">chat</span> Mesaj gönder
                </button>
              </div>
            </div>

            <div className="border border-[#e5e5e5] bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-[#0059ab] font-bold mb-3 text-[13px]">
                <span className="material-symbols-outlined text-[20px]">security</span>
                Güvenlik İpuçları
              </div>
              <div className="text-[11px] text-[#666] leading-relaxed">
                Kiralayacağınız gayrimenkulu görmeden kapora ve benzeri bir ödeme gerçekleştirmeyin.
                <br /><br />
                Detaylı bilgi için <a href="#" className="text-[#0059ab] hover:underline">tıklayın.</a>
              </div>
            </div>

          </div>

        </div>

        {/* Tabbed Section */}
        <PropertyTabs
          description={property.description}
          location={property.location}
          mapLocation={property.mapLocation}
          price={property.price}
          area={property.area}
          type={property.type}
          status={property.status}
          interiorFeatures={property.interiorFeatures}
          exteriorFeatures={property.exteriorFeatures}
          neighborhoodFeatures={property.neighborhoodFeatures}
          transportation={property.transportation}
        />

      </div>
    </div>
  );
}
