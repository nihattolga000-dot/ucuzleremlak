import { prisma } from '@/lib/prisma';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PropertiesMapClient from '@/components/PropertiesMapClient';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Harita Üzerinde İlan Ara | Üçüzler Emlak',
};

export default async function MapSearchPage() {
  const properties = await prisma.property.findMany({
    where: { listingStatus: 'Yayında' },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#131b2e] flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#b70011] text-[28px]">map</span>
              Harita Üzerinde İlan Arama
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Harita üzerindeki pinlere tıklayarak ilan fiyatlarını ve detaylarını inceleyebilirsiniz
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#b70011] text-sm font-semibold text-slate-700 hover:text-[#b70011] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">list</span>
            Liste Görünümüne Dön
          </Link>
        </div>

        <PropertiesMapClient properties={properties} />
      </main>

      <SiteFooter />
    </div>
  );
}
