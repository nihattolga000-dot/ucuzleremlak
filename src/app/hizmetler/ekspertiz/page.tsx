import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Ekspertiz & Değerleme | Üçüzler Emlak',
  description: 'SPK lisanslı değerleme uzmanlarıyla gayrimenkul ekspertizi ve piyasa değer raporu.',
};

const reportTypes = [
  { icon: 'home', title: 'Konut Ekspertizi', desc: 'Daire, villa, müstakil ev ve rezidanslara yönelik detaylı değer tespiti.' },
  { icon: 'store', title: 'Ticari Değerleme', desc: 'Ofis, mağaza, depo ve üretim tesisleri için piyasa değeri raporu.' },
  { icon: 'landscape', title: 'Arsa & Arazi', desc: 'İmar durumu, parsel değeri ve yatırım potansiyeli analizi.' },
  { icon: 'apartment', title: 'Proje Değerleme', desc: 'İnşaat halindeki projeler için maliyet ve piyasa değeri karşılaştırması.' },
  { icon: 'bar_chart', title: 'Piyasa Analizi', desc: 'Bölge bazlı fiyat eğilimleri ve yatırım getiri projeksiyonu.' },
  { icon: 'receipt_long', title: 'Banka Ekspertizi', desc: 'Konut kredisi ve ipotek işlemleri için banka onaylı değerleme raporu.' },
];

const process = [
  { icon: 'calendar_today', title: 'Randevu', desc: 'Online veya telefonla randevu alın.' },
  { icon: 'home_search', title: 'Yerinde İnceleme', desc: 'Uzmanımız mülkü yerinde inceler.' },
  { icon: 'analytics', title: 'Piyasa Analizi', desc: 'Bölge verileri ve emsal karşılaştırması yapılır.' },
  { icon: 'description', title: 'Rapor Teslimi', desc: 'Detaylı PDF rapor 3-5 iş günü içinde teslim edilir.' },
];

export default function EkspertizPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">

        <section className="relative bg-inverse-surface text-surface py-space-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-inverse-surface via-inverse-surface/95 to-secondary/20" />
          <div className="relative z-10 max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">analytics</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">SPK Lisanslı</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl lg:text-[3rem] font-extrabold text-surface-bright tracking-tight leading-tight mb-space-md max-w-3xl">
              Ekspertiz &amp; Değerleme
            </h1>
            <p className="font-body-xl text-body-xl text-surface-dim/80 max-w-2xl leading-relaxed mb-space-xl">
              SPK lisanslı değerleme uzmanlarımızla gayrimenkulünüzün gerçek piyasa değerini öğrenin. Bankalar ve mahkemeler tarafından kabul edilen resmi raporlar.
            </p>
            <div className="flex gap-space-md flex-wrap">
              <Link href="/iletisim" className="px-space-xl py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg font-bold transition-all shadow-lg flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-body-md">calendar_today</span>
                Randevu Al
              </Link>
            </div>
          </div>
        </section>

        {/* Report types */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="text-center mb-space-xl">
            <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface">Değerleme Raporları</h2>
            <p className="font-body-lg text-body-lg text-secondary mt-space-xs">Her mülk tipine özel kapsamlı ekspertiz raporları</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-lg">
            {reportTypes.map((r) => (
              <div key={r.title} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col gap-space-sm group">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-headline-sm transition-colors">{r.icon}</span>
                </div>
                <div className="font-headline-sm text-headline-sm font-bold text-on-surface">{r.title}</div>
                <div className="font-body-sm text-body-sm text-secondary leading-relaxed">{r.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="w-full bg-surface-container-low/50 py-space-2xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="text-center mb-space-xl">
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface">Süreç</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-space-lg">
              {process.map((p) => (
                <div key={p.title} className="flex flex-col items-center text-center gap-space-sm">
                  <div className="w-16 h-16 rounded-2xl bg-surface-container-lowest shadow-md flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-headline-md">{p.icon}</span>
                  </div>
                  <div className="font-label-lg text-label-lg font-bold text-on-surface">{p.title}</div>
                  <div className="font-body-sm text-body-sm text-secondary">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="bg-gradient-to-r from-inverse-surface to-secondary/30 rounded-2xl p-space-2xl flex flex-col md:flex-row items-center gap-space-xl shadow-2xl">
            <div className="flex-1 flex flex-col gap-space-md">
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-surface-bright">Mülkünüzün Değerini Öğrenin</h2>
              <p className="font-body-lg text-body-lg text-surface-dim/80 leading-relaxed">Banka, satış veya sigorta amaçlı ekspertiz için hemen randevu alın.</p>
            </div>
            <Link href="/iletisim" className="px-space-2xl py-space-md rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-xl text-label-lg font-bold transition-all shadow-lg flex items-center gap-space-sm whitespace-nowrap">
              <span className="material-symbols-outlined text-body-lg">call</span>
              Randevu Al
            </Link>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
