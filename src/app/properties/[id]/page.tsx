import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import PropertyTabs from '@/components/PropertyTabs';
import PropertyGallery from '@/components/PropertyGallery';
import { TopShareActions, ContactCardActions } from '@/components/PropertyDetailActions';
import RelatedProperties from '@/components/RelatedProperties';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) {
    return {
      title: 'İlan Detayı | Üçüzler Emlak',
      description: 'Üçüzler Emlak güvencesiyle satılık / kiralık lüks gayrimenkul detayları.',
    };
  }

  const title = `${property.title} | Üçüzler Emlak`;
  const description = property.description
    ? property.description.substring(0, 155)
    : `${property.location} - ${property.bedrooms} - ${property.area} m²`;
  const images = property.coverImage ? [property.coverImage] : [];

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ucuzleremlak.com'),
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'tr_TR',
      siteName: 'Üçüzler Emlak',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });

  const relatedProperties = property
    ? await prisma.property.findMany({
        where: {
          id: { not: id },
          OR: [
            { type: property.type },
            { status: property.status },
          ],
        },
        take: 3,
        orderBy: { createdAt: 'desc' },
      })
    : [];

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
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] flex flex-col">
      <SiteHeader />

      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-500">
            <Link href="/" className="hover:text-[#b70011] transition-colors font-medium">Ana Sayfa</Link>
            <span className="material-symbols-outlined text-[14px] text-slate-400">chevron_right</span>
            <Link href={`/?type=${encodeURIComponent(property.type)}#detayli-filtre`} className="hover:text-[#b70011] transition-colors font-medium">{property.type}</Link>
            <span className="material-symbols-outlined text-[14px] text-slate-400">chevron_right</span>
            <Link href={`/?status=${encodeURIComponent(property.status)}#detayli-filtre`} className="hover:text-[#b70011] transition-colors font-medium">{property.status}</Link>
            <span className="material-symbols-outlined text-[14px] text-slate-400">chevron_right</span>
            <span className="text-slate-900 font-semibold truncate max-w-[220px] sm:max-w-none">{property.location}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <span>İlan No:</span>
            <span className="font-mono font-bold text-[#b70011] bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
              {property.propertyNo}
            </span>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Header: Title, Location, Price & Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                property.status === 'Satılık'
                  ? 'bg-[#b70011] text-white'
                  : 'bg-amber-500 text-white'
              }`}>
                {property.status}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 text-white">
                {property.type}
              </span>
              {property.titleStatus && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">verified</span>
                  {property.titleStatus}
                </span>
              )}
              {property.isExclusive && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">workspace_premium</span>
                  Tek Yetkili
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#131b2e] tracking-tight leading-tight">
              {property.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <span className="material-symbols-outlined text-[18px] text-[#b70011]">location_on</span>
                {property.location}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="material-symbols-outlined text-[17px]">calendar_today</span>
                {new Date(property.createdAt).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 shrink-0">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#b70011] tracking-tight">
              {property.price.toLocaleString('tr-TR')} <span className="text-xl font-bold">{currencySymbol}</span>
            </div>
            <TopShareActions
              id={property.id}
              title={property.title}
              propertyNo={property.propertyNo}
              priceText={`${property.price.toLocaleString('tr-TR')} ${currencySymbol}`}
            />
          </div>
        </div>

        {/* Main Grid: Gallery + Quick Highlights (Left) | Contact & Trust Sidebar (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm">
              <PropertyGallery images={allImages} title={property.title} />
            </div>

            {/* Quick Highlight Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: 'square_foot', label: 'Brüt / Net Alan', value: property.netArea > 0 ? `${property.area} / ${property.netArea} m²` : (property.area > 0 ? `${property.area} m²` : 'Belirtilmemiş') },
                { icon: 'bed', label: 'Oda Sayısı', value: property.bedrooms || 'Belirtilmemiş' },
                { icon: 'layers', label: 'Bulunduğu Kat', value: property.floorNumber ? `${property.floorNumber}${property.totalFloors ? ` / ${property.totalFloors}` : ''}` : (property.totalFloors || 'Belirtilmemiş') },
                { icon: 'local_fire_department', label: 'Isıtma', value: property.heating || 'Belirtilmemiş' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col gap-1.5">
                  <div className="w-9 h-9 rounded-xl bg-rose-50 text-[#b70011] flex items-center justify-center mb-1">
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{item.label}</span>
                  <span className="text-sm font-bold text-[#131b2e] truncate" title={item.value}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* All Technical Specs Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
              <h2 className="text-lg font-bold text-[#131b2e] mb-5 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-[#b70011] rounded-full"></span>
                Gayrimenkul Künyesi & Teknik Detaylar
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                {[
                  { label: 'İlan No', value: <span className="text-[#b70011] font-bold font-mono">{property.propertyNo}</span> },
                  { label: 'Emlak Türü', value: property.type },
                  { label: 'İlan Durumu', value: property.status },
                  { label: 'Brüt Alan', value: property.area > 0 ? `${property.area} m²` : 'Belirtilmemiş' },
                  ...(property.netArea > 0 ? [{ label: 'Net Alan', value: `${property.netArea} m²` }] : []),
                  { label: 'Oda Sayısı', value: property.bedrooms || 'Belirtilmemiş' },
                  { label: 'Bina Yaşı', value: property.buildingAge || 'Belirtilmemiş' },
                  ...(property.floorNumber ? [{ label: 'Bulunduğu Kat', value: property.floorNumber }] : []),
                  ...(property.totalFloors ? [{ label: 'Kat Sayısı', value: property.totalFloors }] : []),
                  { label: 'Isıtma Sistemi', value: property.heating || 'Belirtilmemiş' },
                  { label: 'Banyo Sayısı', value: property.bathrooms ? `${property.bathrooms} Banyo` : '1 Banyo' },
                  ...(property.balcony ? [{ label: 'Balkon', value: property.balcony }] : []),
                  ...(property.kitchen ? [{ label: 'Mutfak Tipi', value: property.kitchen }] : []),
                  ...(property.parking ? [{ label: 'Otopark', value: property.parking }] : []),
                  ...(property.facade ? [{ label: 'Cephe Yönü', value: property.facade }] : []),
                  { label: 'Tapu Durumu', value: <span className="font-bold text-emerald-700">{property.titleStatus || 'Kat Mülkiyeti'}</span> },
                  { label: 'Kullanım Durumu', value: property.usageStatus || 'Boş' },
                  { label: 'Krediye Uygunluk', value: property.isCreditEligible ? 'Evet (Uygun)' : 'Hayır' },
                  { label: 'Takas', value: property.isExchangeable ? 'Evet (Takaslı)' : 'Hayır' },
                  ...(property.dues > 0 ? [{ label: 'Aidat', value: `${property.dues.toLocaleString('tr-TR')} TL` }] : []),
                  ...(property.deposit > 0 ? [{ label: 'Depozito', value: `${property.deposit.toLocaleString('tr-TR')} TL` }] : []),
                  { label: 'Kimden', value: <span className="font-semibold text-[#131b2e]">{property.fromWho || property.agentName || 'Üçüzler Emlak'}</span> },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">{row.label}</span>
                    <span className="text-[#131b2e] font-semibold text-right">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Sticky Contact & Trust */}
          <div className="lg:col-span-4">
            <div className="sticky top-6 space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
                <ContactCardActions
                  agentName={property.agentName || "Mustafa AÇIKYÜREK"}
                  phone="+90 545 559 62 12"
                  title={property.title}
                  propertyNo={property.propertyNo}
                />
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                <div className="flex items-center gap-2.5 text-[#131b2e] font-bold mb-2 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  </div>
                  Üçüzler Emlak Güvencesi
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tüm portföylerimiz yerinde ekspertiz edilmiş olup, tapu ve mevzuat kontrolleri kurumumuz tarafından titizlikle yürütülmektedir.
                </p>
              </div>

              <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2.5 font-bold mb-2 text-sm">
                  <span className="material-symbols-outlined text-[18px] text-amber-400">security</span>
                  Güvenli İşlem İpucu
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Kiralayacağınız veya satın alacağınız gayrimenkulü yerinde görmeden kapora ve benzeri bir ödeme gerçekleştirmeyin.
                </p>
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
          viewFeatures={property.viewFeatures}
          suitableForDisabled={property.suitableForDisabled}
        />

        {/* Related Properties */}
        <div className="mt-12">
          <RelatedProperties properties={relatedProperties} />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
