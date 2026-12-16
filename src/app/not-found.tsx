import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-[80vh] flex items-center justify-center py-space-2xl">
        <div className="max-w-2xl mx-auto px-margin text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-primary-fixed/20 text-primary mb-space-md">
            <span className="material-symbols-outlined text-label-md">error</span>
            <span className="font-label-md text-label-md font-bold uppercase tracking-widest">Hata 404</span>
          </div>

          {/* Big number */}
          <h1 className="text-7xl md:text-9xl font-black text-on-surface tracking-tight leading-none bg-gradient-to-r from-primary via-tertiary to-secondary bg-clip-text text-transparent">
            404
          </h1>

          <h2 className="font-headline-lg text-2xl md:text-3xl font-extrabold text-on-surface mt-space-md mb-space-xs">
            Aradığınız Sayfa veya İlan Bulunamadı
          </h2>

          <p className="font-body-lg text-body-md text-secondary max-w-md mx-auto leading-relaxed mb-space-xl">
            Ulaşmaya çalıştığınız gayrimenkul ilanı satılmış, süresi dolmuş veya bağlantı adresi değiştirilmiş olabilir.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-space-sm w-full max-w-md mb-space-xl">
            <Link
              href="/"
              className="flex-1 min-w-[160px] py-space-sm px-space-lg rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-lg font-bold transition-all shadow-lg flex items-center justify-center gap-space-xs"
            >
              <span className="material-symbols-outlined text-body-md">home</span>
              Ana Sayfa
            </Link>
            <Link
              href="/#detayli-filtre"
              className="flex-1 min-w-[160px] py-space-sm px-space-lg rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-lg font-bold transition-colors flex items-center justify-center gap-space-xs"
            >
              <span className="material-symbols-outlined text-body-md">search</span>
              İlanları Keşfet
            </Link>
          </div>

          {/* Quick Categories */}
          <div className="border-t border-surface-container-high pt-space-lg w-full">
            <div className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider mb-space-sm">
              Hızlı Bağlantılar
            </div>
            <div className="flex flex-wrap justify-center gap-space-sm">
              <Link href="/?status=Satılık#detayli-filtre" className="text-xs bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-surface-container-high hover:border-primary text-on-surface transition-colors">
                Satılık Daireler
              </Link>
              <Link href="/?status=Kiralık#detayli-filtre" className="text-xs bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-surface-container-high hover:border-primary text-on-surface transition-colors">
                Kiralık Portföy
              </Link>
              <Link href="/hizmetler/bina-yonetimi" className="text-xs bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-surface-container-high hover:border-primary text-on-surface transition-colors">
                Bina Yönetimi
              </Link>
              <Link href="/iletisim" className="text-xs bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-surface-container-high hover:border-primary text-on-surface transition-colors">
                İletişim &amp; Ofis
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
