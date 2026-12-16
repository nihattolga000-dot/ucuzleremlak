import React from 'react';
import Link from 'next/link';
import SortSelect from '@/components/SortSelect';
import LocationSelect from '@/components/LocationSelect';
import FilterSidebar from '@/components/FilterSidebar';
import SearchBar from '@/components/SearchBar';
import SortDropdown from '@/components/SortDropdown';
import SiteFooter from '@/components/SiteFooter';

import { prisma } from '@/lib/prisma';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
  const sp = await searchParams;
  const where: any = { listingStatus: 'Yayında' };

  if (sp.status && sp.status !== '') {
    where.status = {
      in: sp.status === 'Kiralık' ? ['Kiralık', 'RENT'] : ['Satılık', 'SALE'],
    };
  }

  // Kategori ve Tip Filtreleme
  if (sp.category && sp.category !== '') {
    if (sp.category === 'Isyeri' || sp.category === 'Ticari') {
      where.type = { contains: 'Ticari' };
    } else if (sp.category === 'Arsa') {
      where.type = { contains: 'Arsa' };
    } else if (sp.category === 'Bina') {
      where.type = { contains: 'Bina' };
    } else if (sp.category === 'Devremulk') {
      where.titleStatus = { contains: 'Devre' };
    } else if (sp.category === 'Turistik') {
      where.type = { contains: 'Turistik' };
    }
  }

  if (sp.type && sp.type !== '' && sp.type !== 'Konut' && sp.type !== 'Tümü') {
    where.type = { contains: sp.type };
  }

  // Konum (İlçe ve Mahalle) Filtreleme
  const locationConditions: any[] = [];
  if (sp.district && sp.district !== '') {
    locationConditions.push({ location: { contains: sp.district } });
  }
  if (sp.neighborhood && sp.neighborhood !== '') {
    // " Mah" veya " Mah." ifadesini temizleyerek aramayı esnek yapıyoruz
    const cleanNeigh = sp.neighborhood.replace(/\s*Mah\.?$/i, '').trim();
    if (cleanNeigh) {
      locationConditions.push({ location: { contains: cleanNeigh } });
    }
  }

  if (locationConditions.length === 1) {
    where.location = locationConditions[0].location;
  } else if (locationConditions.length > 1) {
    where.AND = locationConditions;
  }

  if (sp.minPrice || sp.maxPrice) {
    where.price = {};
    if (sp.minPrice) where.price.gte = parseInt(sp.minPrice as string, 10);
    if (sp.maxPrice) where.price.lte = parseInt(sp.maxPrice as string, 10);
  }

  if (sp.minArea || sp.maxArea) {
    where.area = {};
    if (sp.minArea) where.area.gte = parseInt(sp.minArea as string, 10);
    if (sp.maxArea) where.area.lte = parseInt(sp.maxArea as string, 10);
  }

  // Oda Sayısı (bedrooms veya rooms parametresi)
  const roomsParam = sp.bedrooms || sp.rooms;
  if (roomsParam && roomsParam !== '') {
    const roomList = roomsParam.split(',').map(r => r.trim()).filter(Boolean);
    if (roomList.length > 0) {
      where.bedrooms = { in: roomList };
    }
  }

  if (sp.heating && sp.heating !== '') {
    where.heating = { in: (sp.heating as string).split(',').map(s => s.trim()).filter(Boolean) };
  }

  if (sp.bathrooms && sp.bathrooms !== '') {
    const bathNum = parseInt(sp.bathrooms, 10);
    if (!isNaN(bathNum)) {
      where.bathrooms = { gte: bathNum };
    }
  }

  if (sp.kitchen && sp.kitchen !== '') {
    where.kitchen = { contains: sp.kitchen };
  }

  if (sp.ages && sp.ages !== '') {
    where.buildingAge = { in: (sp.ages as string).split(',').map(s => s.trim()).filter(Boolean) };
  }

  if (sp.titleStatus && sp.titleStatus !== '') {
    where.titleStatus = { in: (sp.titleStatus as string).split(',').map(s => s.trim()).filter(Boolean) };
  }

  // Para birimi (TL ve TRY uyumluluğu)
  if (sp.currency && sp.currency !== '') {
    if (sp.currency === 'TL' || sp.currency === 'TRY') {
      where.currency = { in: ['TL', 'TRY'] };
    } else {
      where.currency = sp.currency;
    }
  }

  let orderBy: any = { createdAt: 'desc' };
  if (sp.sort === 'price_asc') {
    orderBy = { price: 'asc' };
  } else if (sp.sort === 'price_desc') {
    orderBy = { price: 'desc' };
  } else if (sp.sort === 'area_desc') {
    orderBy = { area: 'desc' };
  } else if (sp.sort === 'date_desc') {
    orderBy = { createdAt: 'desc' };
  }

  const PAGE_SIZE = 6;
  const rawPage = parseInt(sp.page || '1', 10);
  const requestedPage = isNaN(rawPage) || rawPage < 1 ? 1 : rawPage;

  const totalProperties = await prisma.property.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalProperties / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);

  const properties = await prisma.property.findMany({
    where,
    orderBy,
    skip: (currentPage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const startItem = totalProperties === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * PAGE_SIZE, totalProperties);

  function getPaginationPages(current: number, total: number): (number | string)[] {
    if (total <= 5) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    if (current <= 3) {
      return [1, 2, 3, 4, '...', total];
    }
    if (current >= total - 2) {
      return [1, '...', total - 3, total - 2, total - 1, total];
    }
    return [1, '...', current - 1, current, current + 1, '...', total];
  }

  const paginationPages = getPaginationPages(currentPage, totalPages);

  const createPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(sp)) {
      if (value && key !== 'page') {
        params.set(key, value);
      }
    }
    if (pageNumber > 1) {
      params.set('page', pageNumber.toString());
    }
    const queryString = params.toString();
    return queryString ? `/?${queryString}#detayli-filtre` : '/#detayli-filtre';
  };
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_4px_20px_-4px_rgba(19,27,46,0.06)]">
        <div className="h-20 w-full max-w-7xl mx-auto px-margin flex items-center justify-between gap-space-md">
          <Link href="/" className="flex items-center gap-space-sm shrink-0">
            <div className="w-11 h-11 rounded-lg bg-surface-container-high flex items-center justify-center p-space-xs">
              <span className="material-symbols-outlined text-primary text-headline-sm">real_estate_agent</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface uppercase font-bold leading-tight">ÜÇÜZLER</span>
              <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Emlak &amp; Bina Yönetimi</span>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-space-md">
            <Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors py-space-xs px-space-sm font-semibold" href="/?status=Satılık#detayli-filtre">Satılık</Link>
            <Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors py-space-xs px-space-sm font-semibold" href="/?status=Kiralık#detayli-filtre">Kiralık</Link>
            <Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors py-space-xs px-space-sm font-semibold" href="/?type=Villa#detayli-filtre">Projeler &amp; Villa</Link>
            <Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors py-space-xs px-space-sm font-semibold" href="https://ucuzlerbinayonetimi.com" target="_blank">Bina Yönetimi</Link>
            <Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors py-space-xs px-space-sm font-semibold" href="#kurumsal">Kurumsal</Link>
          </nav>
          <div className="flex items-center gap-space-sm shrink-0">
            <Link className="hidden sm:flex items-center gap-space-xs px-space-sm py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" href="/karsilastir">
              <span className="material-symbols-outlined text-body-lg text-secondary">compare_arrows</span>
              <span className="font-label-sm text-label-sm font-medium">Karşılaştır</span>
            </Link>
            <Link className="hidden sm:flex items-center gap-space-xs px-space-sm py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" href="/favoriler">
              <span className="material-symbols-outlined text-body-lg text-primary">favorite</span>
              <span className="font-label-sm text-label-sm font-medium">Favoriler</span>
            </Link>
            <Link className="flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg px-space-md py-space-sm rounded-lg transition-all shadow-[0_8px_16px_-4px_rgba(220,38,38,0.25)]" href="/iletisim">
              <span className="material-symbols-outlined text-body-md">call</span>
              <span className="hidden sm:inline">İletişim</span>
            </Link>
          </div>
        </div>
      </header><main className="w-full pt-20 bg-surface min-h-[calc(100vh-80px)]"><div className="flex flex-col w-full">

        <section className="relative w-full overflow-hidden bg-inverse-surface text-surface">

          <div className="absolute inset-0 z-0">
            <div className="w-full h-full bg-cover bg-center scale-105 transform motion-safe:transition-transform motion-safe:duration-1000" data-alt="Ultra-luxury modern architectural concrete and glass villa at twilight on the Istanbul Bosphorus with infinity pool reflection, deep midnight blue evening sky, warm architectural bronze interior lighting, and lush cypress trees." style={{ "backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBrTGKJHdNNasUOZNh--tMr2SPpp7lyfHAHaq8rnBixB9ln9U1sLzwhIGcm7XMYknvibxxdTNUTWf7z-eA9pe-TVmLYLbohjnvRmC_V1JzUsPOJF5SdICCKptKnjELCcc1h0wno-s-wRgBqe4s6YNnvn0KEIFzk_Rd7iDX5T8JBbTrWt_ay_QN5O_wvDKY6kr7TlZBATDwFK1DlAfoq9T9FiidzELPrx75TyWgGR0CAXlqGIUvfZFfwbg')" }}>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface via-inverse-surface/85 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-transparent to-inverse-surface/50"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-margin pt-space-2xl pb-space-2xl lg:pb-space-2xl">

            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 backdrop-blur-md mb-space-lg shadow-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed animate-ping"></span>
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">verified_user</span>
              <span className="font-label-md text-label-md text-surface-bright tracking-wide uppercase font-semibold">Üçüzler Güvencesiyle 15+ Yıllık Prestij &amp; Tecrübe</span>
              <span className="text-surface-dim/40">•</span>
              <span className="font-label-sm text-label-sm text-tertiary-fixed font-bold">Lisanslı Danışmanlık</span>
            </div>

            <div className="max-w-3xl">
              <h1 className="font-headline-xl text-headline-xl lg:text-display-hero font-extrabold text-surface-bright tracking-tight leading-tight mb-space-md">
                Ayrıcalıklı Yaşam Alanları &amp; <span className="bg-gradient-to-r from-primary-fixed via-surface-bright to-tertiary-fixed bg-clip-text text-transparent">Kurumsal Güvenilirlikle</span> Emlak Danışmanlığı.
              </h1>
              <p className="font-body-xl text-body-xl text-surface-dim/90 max-w-2xl font-light leading-relaxed mb-space-xl">
                Boğaz yalılarından rezidans çatı katlarına, müstakil orman villalarından ticari plazalara kadar Türkiye’nin en seçkin gayrimenkul portföyü tek çatı altında.
              </p>
            </div>

            <div className="w-full bg-surface-container-lowest/95 backdrop-blur-2xl rounded-xl shadow-2xl p-space-md lg:p-space-lg text-on-surface">

              <div className="w-full relative z-10 px-margin">
                <SearchBar />
              </div>
            </div>
          </div>
        </section>



        <section id="detayli-filtre" className="w-full max-w-7xl mx-auto px-margin py-space-xl scroll-mt-24">
          <div className="flex flex-col lg:flex-row items-start gap-space-xl">

            <FilterSidebar totalProperties={properties.length} />

            <div className="flex-1 w-full min-w-0 flex flex-col gap-space-md">

              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
                <div>
                  <div className="flex items-center gap-space-xs text-secondary font-body-sm text-body-sm mb-0.5">
                    <span className="font-bold text-on-surface">Tüm İlanlar</span>
                  </div>
                  <div className="flex items-center gap-space-xs">
                    <span className="font-headline-sm text-headline-sm font-bold text-on-surface">{properties.length} Sonuç Bulundu</span>
                  </div>
                </div>

                <div className="flex items-center gap-space-sm self-stretch md:self-auto justify-between md:justify-end">

                  <div className="flex items-center gap-1 bg-surface-container-low px-space-sm py-1.5 rounded-lg">
                    <span className="material-symbols-outlined text-secondary text-label-md">sort</span>
                    <SortSelect currentSort={sp.sort} />
                  </div>
                </div>
              </div>

              {/* Seçili filtreler (varsayılan olarak boş) */}
              <div className="flex items-center gap-space-xs flex-wrap hidden">
                <span className="font-label-sm text-label-sm text-secondary font-bold">Uygulanan Filtreler:</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">

                {properties.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-secondary">
                    Henüz ilan bulunmamaktadır.
                  </div>
                ) : properties.map(property => (
                  <article key={property.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
                    <div className="relative w-full h-64 overflow-hidden">
                      <Image src={property.coverImage} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
                      <div className="absolute top-space-sm left-space-sm flex flex-col gap-1 items-start">
                        {property.isExclusive && <span className="px-2.5 py-1 rounded bg-primary-container text-on-primary font-label-sm text-label-sm font-bold uppercase shadow-sm">Tek Yetkili</span>}
                        {property.hasVerifiedTitle && <span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold flex items-center gap-1 shadow-sm"><span className="material-symbols-outlined text-label-sm">verified</span> Doğrulanmış Tapu</span>}
                      </div>
                      <div className="absolute bottom-space-sm left-space-sm right-space-sm flex items-end justify-between text-surface-bright">
                        <div>
                          <div className="font-headline-lg text-headline-lg font-extrabold tracking-tight drop-shadow-md">{property.price.toLocaleString('tr-TR')} {property.currency}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-space-md flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1 text-primary font-label-md text-label-md font-bold mb-1">
                          <span className="material-symbols-outlined text-label-md">location_on</span>
                          <span>{property.location}</span>
                        </div>
                        <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface leading-snug line-clamp-2 mb-space-sm group-hover:text-primary transition-colors">{property.title}</h3>

                        <div className="grid grid-cols-3 gap-space-xs py-space-xs bg-surface-container-low rounded-lg mb-space-md text-center">
                          <div>
                            <span className="text-[11px] uppercase text-secondary font-bold block">Oda</span>
                            <span className="font-label-md text-label-md font-bold text-on-surface">{property.bedrooms}</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase text-secondary font-bold block">Banyo</span>
                            <span className="font-label-md text-label-md font-bold text-on-surface">{property.bathrooms}</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase text-secondary font-bold block">Brüt m²</span>
                            <span className="font-label-md text-label-md font-bold text-on-surface">{property.area} m²</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-space-sm flex items-center justify-between gap-space-sm">
                        <Link href={`/properties/${property.id}`} className="w-full text-center px-space-md py-2 rounded-lg bg-inverse-surface hover:bg-on-surface text-surface font-label-sm text-label-sm font-bold transition-all shadow-sm">
                          İncele
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-space-md bg-surface-container-lowest rounded-xl p-space-md flex items-center justify-between shadow-sm">
                <div className="font-body-sm text-body-sm text-secondary">
                  {totalProperties === 0 ? (
                    <>Toplam <span className="font-bold text-on-surface">0</span> portföy bulundu</>
                  ) : totalPages <= 1 ? (
                    <>Toplam <span className="font-bold text-on-surface">{totalProperties}</span> portföyden <span className="font-bold text-on-surface">tümü</span> gösteriliyor</>
                  ) : (
                    <>Toplam <span className="font-bold text-on-surface">{totalProperties}</span> portföyden <span className="font-bold text-on-surface">{startItem} - {endItem}</span> arası gösteriliyor</>
                  )}
                </div>
                {totalProperties > 0 && (
                  <div className="flex items-center gap-space-xs">
                    {currentPage > 1 ? (
                      <Link
                        href={createPageUrl(currentPage - 1)}
                        className="w-9 h-9 rounded-lg bg-surface-container-low text-secondary hover:bg-surface-container flex items-center justify-center transition-colors"
                        title="Önceki Sayfa"
                      >
                        <span className="material-symbols-outlined text-body-md">chevron_left</span>
                      </Link>
                    ) : (
                      <button
                        disabled
                        className="w-9 h-9 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center opacity-40 cursor-not-allowed"
                        aria-label="Önceki Sayfa"
                      >
                        <span className="material-symbols-outlined text-body-md">chevron_left</span>
                      </button>
                    )}

                    {paginationPages.map((pageNum, idx) => {
                      if (pageNum === '...') {
                        return (
                          <span key={`ellipsis-${idx}`} className="px-1 text-secondary">
                            ...
                          </span>
                        );
                      }
                      const isCurrent = pageNum === currentPage;
                      if (isCurrent) {
                        return (
                          <span
                            key={`page-${pageNum}`}
                            className="w-9 h-9 rounded-lg bg-primary text-on-primary font-bold text-label-md flex items-center justify-center shadow-sm"
                          >
                            {pageNum}
                          </span>
                        );
                      }
                      return (
                        <Link
                          key={`page-${pageNum}`}
                          href={createPageUrl(pageNum as number)}
                          className="w-9 h-9 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container font-semibold text-label-md flex items-center justify-center transition-colors"
                        >
                          {pageNum}
                        </Link>
                      );
                    })}

                    {currentPage < totalPages ? (
                      <Link
                        href={createPageUrl(currentPage + 1)}
                        className="w-9 h-9 rounded-lg bg-surface-container-low text-secondary hover:bg-surface-container flex items-center justify-center transition-colors"
                        title="Sonraki Sayfa"
                      >
                        <span className="material-symbols-outlined text-body-md">chevron_right</span>
                      </Link>
                    ) : (
                      <button
                        disabled
                        className="w-9 h-9 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center opacity-40 cursor-not-allowed"
                        aria-label="Sonraki Sayfa"
                      >
                        <span className="material-symbols-outlined text-body-md">chevron_right</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* İlan Vermek İçin Bizimle İletişime Geçin Bölümü */}
        <section className="w-full max-w-7xl mx-auto px-margin py-space-md">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-surface-container-lowest via-surface to-surface-container-low border border-outline-variant/40 p-space-xl lg:p-space-2xl shadow-lg">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-tertiary/5 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
              <div className="lg:col-span-8 flex flex-col gap-space-sm">
                <div className="inline-flex items-center gap-space-xs px-space-md py-1 rounded-full bg-primary-fixed/40 text-primary w-fit">
                  <span className="material-symbols-outlined text-[18px]">add_home_work</span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider font-bold">Mülk Sahibi misiniz?</span>
                </div>

                <h2 className="font-headline-xl text-headline-xl lg:text-3xl font-extrabold text-on-surface leading-tight">
                  İlan Vermek İçin Bizimle İletişime Geçin
                </h2>

                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                  Dairenizi, villanızı, arsanızı veya ticari mülkünüzü Üçüzler Emlak güvencesiyle en doğru piyasa değerinde, hızlı ve güvenli bir şekilde satmak veya kiraya vermek için uzman danışmanlarımızla hemen iletişime geçin.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-xs mt-2">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30">
                    <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                    <span className="font-label-sm text-label-sm font-semibold text-on-surface">Ücretsiz Ekspertiz</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30">
                    <span className="material-symbols-outlined text-primary text-[20px]">groups</span>
                    <span className="font-label-sm text-label-sm font-semibold text-on-surface">Geniş Alıcı Ağı</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30">
                    <span className="material-symbols-outlined text-primary text-[20px]">photo_camera</span>
                    <span className="font-label-sm text-label-sm font-semibold text-on-surface">Profesyonel Tanıtım</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm shrink-0">
                <a
                  href="https://wa.me/905455596212?text=Merhaba,%20ilan%20vermek%20veya%20m%C3%BClk%C3%BCm%C3%BC%20de%C4%9Ferlendirmek%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-space-xs bg-[#25D366] hover:bg-[#20ba59] text-white font-label-lg text-label-lg font-bold px-space-lg py-space-sm rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <span className="material-symbols-outlined text-body-lg">chat</span>
                  <span>WhatsApp ile İlan Ver</span>
                </a>

                <a
                  href="tel:+905455596212"
                  className="flex items-center justify-center gap-space-xs bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-lg text-label-lg font-bold px-space-lg py-space-sm rounded-xl transition-all border border-outline-variant/30"
                >
                  <span className="material-symbols-outlined text-body-lg text-primary">call</span>
                  <span>0545 559 62 12</span>
                </a>


              </div>
            </div>
          </div>
        </section>

        <section className="w-full max-w-7xl mx-auto px-margin py-space-xl">
          <div className="bg-gradient-to-r from-inverse-surface via-inverse-surface to-secondary/30 rounded-2xl overflow-hidden shadow-2xl text-surface">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">

              <div className="lg:col-span-7 p-space-xl lg:p-space-2xl flex flex-col gap-space-md">
                <div className="inline-flex items-center gap-space-xs px-space-md py-1 rounded-full bg-surface-container-lowest/10 backdrop-blur-md self-start">
                  <span className="material-symbols-outlined text-tertiary-fixed text-label-md">domain_verification</span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary-fixed font-bold">Entegre Tesis ve Yönetim Çözümleri</span>
                </div>
                <h2 className="font-headline-xl text-headline-xl lg:text-headline-xl font-extrabold text-surface-bright leading-tight">
                  Emlak Alım-Satımının Yanı Sıra Profesyonel Tesis &amp; Bina Yönetimi Hizmeti.
                </h2>
                <p className="font-body-lg text-body-xl text-surface-dim/90 font-light leading-relaxed">
                  Üçüzler güvencesiyle siteniz, rezidansınız veya plazanız için Kat Mülkiyeti Hukuku tam uyumu, şeffaf dijital aidat yönetimi, 7/24 teknik bakım ve profesyonel güvenlik kadrosu sağlıyoruz.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-xs">
                  <div className="bg-surface-container-lowest/5 p-space-sm rounded-lg backdrop-blur-sm">
                    <span className="material-symbols-outlined text-tertiary-fixed text-headline-sm mb-1">gavel</span>
                    <div className="font-label-md text-label-md font-bold text-surface-bright">Hukuki Altyapı</div>
                    <div className="text-[12px] text-surface-dim/80">KMK ve resmi mevzuata %100 uyumlu işletme planı.</div>
                  </div>
                  <div className="bg-surface-container-lowest/5 p-space-sm rounded-lg backdrop-blur-sm">
                    <span className="material-symbols-outlined text-primary-fixed text-headline-sm mb-1">account_balance_wallet</span>
                    <div className="font-label-md text-label-md font-bold text-surface-bright">Şeffaf Muhasebe</div>
                    <div className="text-[12px] text-surface-dim/80">Online raporlama ve denetlenebilir banka entegrasyonu.</div>
                  </div>
                  <div className="bg-surface-container-lowest/5 p-space-sm rounded-lg backdrop-blur-sm">
                    <span className="material-symbols-outlined text-tertiary-fixed text-headline-sm mb-1">engineering</span>
                    <div className="font-label-md text-label-md font-bold text-surface-bright">7/24 Teknik Servis</div>
                    <div className="text-[12px] text-surface-dim/80">Asansör, jeneratör, hidrofor ve peyzaj periyodik bakımı.</div>
                  </div>
                </div>
                <div className="flex items-center gap-space-md pt-space-sm flex-wrap">
                  <Link className="px-space-xl py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg font-bold transition-all shadow-lg flex items-center gap-space-xs" href="https://ucuzlerbinayonetimi.com" target="_blank">
                    <span>Bina Yönetim Portalı: ucuzlerbinayonetimi.com</span>
                    <span className="material-symbols-outlined text-body-md">arrow_outward</span>
                  </Link>
                  <Link className="px-space-md py-space-sm rounded-lg bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-bright font-label-lg text-label-lg font-semibold transition-colors flex items-center gap-space-xs" href="/">
                    <span className="material-symbols-outlined text-body-md">call</span>
                    <span>Site Yönetim Teklifi Al</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 p-space-lg lg:p-space-xl flex justify-center">
                <div className="relative w-full max-w-md rounded-xl overflow-hidden shadow-2xl group">
                  <Image width={1200} height={600} alt="Üçüzler Emlak ve Bina Yönetimi Kurumsal Görseli" className="w-full h-auto object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-500 shadow-inner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAduRtIRtHP3KEmdPxRx4aaIwS6HhYr4Fs--un0bw2kdlrqLwKrk-kulncUmasSOsko18gYDx5rRaZ-KHJ2JIsi9df_ZxrZ1gp3xK2Yng9OXbssmAoKOFXT_Q6a4D2T3ciTDlK9tkckl7FxHMFQlCOnPXtS-T333BGlDwTSV1Zp-hAWKc1RoIS9pIs6gv5Gw3N2MlxBtGcN2vviw6qvIAnmNCAAWvkWvchQaAJd4znz4Sz9BlVVGKZQIUy_FCk6qFbmdwo" />
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-space-md left-space-md right-space-md text-surface-bright">
                    <div className="font-label-sm text-label-sm text-tertiary-fixed font-bold uppercase tracking-wider">Kurumsal Güvence</div>
                    <div className="font-headline-sm text-headline-sm font-bold">Yetkili Emlak &amp; Tesis İdaresi</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="hidden sticky bottom-4 z-40 max-w-6xl mx-auto w-[calc(100%-2rem)] bg-surface-container-lowest/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_40px_-10px_rgba(19,27,46,0.25)] border border-surface-container-high/60 p-space-md transition-all duration-300">

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">

            <div className="flex items-center gap-space-sm shrink-0">
              <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-headline-sm">compare</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-headline-sm text-headline-sm font-bold text-on-surface">Karşılaştırma Listesi</span>
                  <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm font-bold">3 / 4 Portföy</span>
                </div>
                <button className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors underline font-medium">Seçimleri Sıfırla</button>
              </div>
            </div>

            <div className="flex items-center gap-space-sm overflow-x-auto w-full md:w-auto py-1 scrollbar-none">

              <div className="flex items-center gap-2 bg-surface-container-low p-1.5 pr-3 rounded-lg shrink-0">
                <div className="w-10 h-10 rounded bg-cover bg-center shrink-0" data-alt="Small thumbnail preview of Tarabya villa in Istanbul." style={{ "backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAb71xHGAJtpPJoibBHM4zS-6Zd7erGyhtZfRBsajuH46yb-nHy7_dQpGYljGw79dYt4xRuz-fmBurR27ERF1CNAHmJwlkD-_0kuH0R8VSHJ4ttZeaMsjMtNQBV_L7HwnbEGX5T6Lau9RbqAkQ6o99U2MqxpBlTSU89OAyvqy5CmFOGKzwmVkxkBLtSeiw3pDEZqOHyTR3_E474R4XtYkzmCOshaOelui6EUplir0VLyFBhDevmmG9sTw')" }}></div>
                <div>
                  <div className="font-label-sm text-label-sm font-bold text-on-surface truncate w-24">Tarabya Villa</div>
                  <div className="font-label-sm text-label-sm text-primary font-bold">48.5M ₺</div>
                </div>
                <span className="material-symbols-outlined text-body-sm text-secondary hover:text-primary cursor-pointer ml-1">close</span>
              </div>

              <div className="flex items-center gap-2 bg-surface-container-low p-1.5 pr-3 rounded-lg shrink-0">
                <div className="w-10 h-10 rounded bg-cover bg-center shrink-0" data-alt="Small thumbnail preview of Levent Loft penthouse in Istanbul." style={{ "backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBf1T1nPAfgbrGx-VCeWl8vO8KWe29EfEHHUiLFkjed4Gao4IXg9DANUhF1CXA4vyhg_02afNiLrE5QM-gwF3XHZnUA8i_4g_8ZPD3RQCi8DBrHh2BoHCCa6LdUo_tFBX7we6kqJbwwxsw6XdBgTEfd6J0ES0bSGY6vr6SWNfSmyKDHm0iVWio9Ki_eHKiPSofyXSiJavv-LPiGehpmDr7dEgfJbi_vvMRQZbYByym8jc7F6jlhB_K6sg')" }}></div>
                <div>
                  <div className="font-label-sm text-label-sm font-bold text-on-surface truncate w-24">Levent Penthouse</div>
                  <div className="font-label-sm text-label-sm text-primary font-bold">32.0M ₺</div>
                </div>
                <span className="material-symbols-outlined text-body-sm text-secondary hover:text-primary cursor-pointer ml-1">close</span>
              </div>

              <div className="flex items-center gap-2 bg-surface-container-low p-1.5 pr-3 rounded-lg shrink-0">
                <div className="w-10 h-10 rounded bg-cover bg-center shrink-0" data-alt="Small thumbnail preview of Etiler duplex apartment in Istanbul." style={{ "backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYz_swqZ6s4GbVD-O8I078k_q0xsGQdUHhZinUDVVHX6xgm0FmLeV3UfcVz4eAA0UszdRJhFqnMW-fghXo5WNk2Vhd1SxphD79dDIfafcbZZ4WRTlM6ReulzQK51XTfo74O1_R--WlkGrKhadbFDgb8zZMdLQo3kta4MPD7kB6yiAiiVVN7EuYanbMTNzsWH-pc1OvAMlNe5uWXWbVAc8hBjoCBj9-yy5EJZuviRgHfm0qDStysuQBig')" }}></div>
                <div>
                  <div className="font-label-sm text-label-sm font-bold text-on-surface truncate w-24">Etiler Dubleks</div>
                  <div className="font-label-sm text-label-sm text-primary font-bold">24.5M ₺</div>
                </div>
                <span className="material-symbols-outlined text-body-sm text-secondary hover:text-primary cursor-pointer ml-1">close</span>
              </div>
            </div>

            <div className="flex items-center gap-space-xs w-full md:w-auto shrink-0">
              <button className="px-space-md py-space-sm rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-md text-label-md font-bold transition-all flex items-center justify-center gap-1" id="toggleMetrics">
                <span className="material-symbols-outlined text-body-md">table_chart</span>
                <span>Hızlı Tablo</span>
              </button>
              <button className="flex-1 md:flex-none px-space-lg py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md font-bold shadow-lg transition-all flex items-center justify-center gap-space-xs">
                <span>3 Portföyü Yan Yana Karşılaştır</span>
                <span className="material-symbols-outlined text-body-md">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="mt-space-md pt-space-md overflow-x-auto" id="quickMetricsPanel">
            <table className="w-full text-left font-label-sm text-label-sm text-on-surface">
              <thead>
                <tr className="text-secondary uppercase text-[10px] tracking-wider">
                  <th className="pb-2 font-bold">Metrik / Kriter</th>
                  <th className="pb-2 font-bold text-on-surface">Tarabya Malikane</th>
                  <th className="pb-2 font-bold text-on-surface">Levent Loft Penthouse</th>
                  <th className="pb-2 font-bold text-on-surface">Etiler Nispetiye Dubleks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                <tr>
                  <td className="py-1.5 text-secondary font-medium">Fiyat</td>
                  <td className="py-1.5 font-bold text-primary">48.500.000 ₺</td>
                  <td className="py-1.5 font-bold text-primary">32.000.000 ₺</td>
                  <td className="py-1.5 font-bold text-primary">24.500.000 ₺</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-secondary font-medium">Birim Fiyat (m²)</td>
                  <td className="py-1.5 font-semibold">107.777 ₺ / m²</td>
                  <td className="py-1.5 font-semibold">114.285 ₺ / m²</td>
                  <td className="py-1.5 font-semibold">125.641 ₺ / m²</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-secondary font-medium">Oda Sayısı / Net m²</td>
                  <td className="py-1.5 font-semibold">5+2 / 390 m²</td>
                  <td className="py-1.5 font-semibold">4+1 / 240 m²</td>
                  <td className="py-1.5 font-semibold">3+1 / 170 m²</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-secondary font-medium">Aylık Bina Aidatı</td>
                  <td className="py-1.5 font-semibold text-tertiary">8.500 ₺ / Ay</td>
                  <td className="py-1.5 font-semibold text-tertiary">6.200 ₺ / Ay</td>
                  <td className="py-1.5 font-semibold text-tertiary">4.800 ₺ / Ay</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-secondary font-medium">Otopark Kapasitesi</td>
                  <td className="py-1.5 font-semibold">Özel Kapalı (4 Araç)</td>
                  <td className="py-1.5 font-semibold">Tahsisli Kapalı (3 Araç)</td>
                  <td className="py-1.5 font-semibold">Kapalı Otopark (2 Araç)</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-secondary font-medium">Tapu &amp; İpotek Durumu</td>
                  <td className="py-1.5 font-semibold text-tertiary">Kat Mülkiyeti (Temiz)</td>
                  <td className="py-1.5 font-semibold text-tertiary">Kat Mülkiyeti (Temiz)</td>
                  <td className="py-1.5 font-semibold text-tertiary">Kat Mülkiyeti (Temiz)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </aside>


      </div></main><SiteFooter />
    </>
  );
}
