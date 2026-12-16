import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Özel Varlık & Portföy Yönetimi | Üçüzler Emlak',
  description: 'Gayrimenkul yatırımlarınızı profesyonel portföy yönetimiyle büyütün. Kira geliri optimizasyonu ve varlık planlaması.',
};

const services = [
  { icon: 'account_balance', title: 'Varlık Analizi', desc: 'Mevcut gayrimenkul varlıklarınızın değer ve getiri analizinin yapılması.' },
  { icon: 'trending_up', title: 'Yatırım Stratejisi', desc: 'Hedeflerinize göre alım/satım zamanlaması ve portföy çeşitlendirme önerileri.' },
  { icon: 'payments', title: 'Kira Geliri Yönetimi', desc: 'Kiralık mülklerinizde tahsilat, kiracı yönetimi ve kira optimizasyonu.' },
  { icon: 'home_repair_service', title: 'Mülk Bakım Koordinasyonu', desc: 'Bakım, tamirat ve tadilat süreçlerinin koordinasyonu ve denetimi.' },
  { icon: 'bar_chart', title: 'Performans Raporlama', desc: 'Aylık ve yıllık portföy performans raporları ile getiri takibi.' },
  { icon: 'diversity_3', title: 'Miras & Devir Planlaması', desc: 'Gayrimenkul varlıklarının nesiller arası devri için hukuki planlama desteği.' },
];

const features = [
  { stat: '%98', label: 'Müşteri Memnuniyeti' },
  { stat: '150+', label: 'Yönetilen Portföy' },
  { stat: '12M+', label: 'TL Yönetilen Kira Geliri' },
  { stat: '7/24', label: 'Erişim ve Raporlama' },
];

export default function PortfoyYonetimiPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">

        <section className="relative bg-inverse-surface text-surface py-space-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-inverse-surface via-inverse-surface/95 to-tertiary/10" />
          <div className="relative z-10 max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">portfolio</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">Varlık Yönetimi</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl lg:text-[3rem] font-extrabold text-surface-bright tracking-tight leading-tight mb-space-md max-w-3xl">
              Özel Varlık &amp; Portföy Yönetimi
            </h1>
            <p className="font-body-xl text-body-xl text-surface-dim/80 max-w-2xl leading-relaxed mb-space-xl">
              Gayrimenkul yatırımlarınızı büyütmek ve korumak için kişiselleştirilmiş portföy yönetimi hizmeti sunuyoruz.
            </p>
            <Link href="/iletisim" className="px-space-xl py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg font-bold transition-all shadow-lg flex items-center gap-space-xs w-fit">
              <span className="material-symbols-outlined text-body-md">call</span>
              Ücretsiz Danışmanlık
            </Link>
          </div>
        </section>

        {/* Stats */}
        <section className="w-full bg-surface-container-lowest shadow-sm py-space-xl">
          <div className="max-w-7xl mx-auto px-margin grid grid-cols-2 md:grid-cols-4 gap-space-lg">
            {features.map((f) => (
              <div key={f.label} className="flex flex-col items-center text-center gap-1">
                <div className="font-headline-xl text-headline-xl font-extrabold text-primary">{f.stat}</div>
                <div className="font-body-sm text-body-sm text-secondary">{f.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="text-center mb-space-xl">
            <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface">Hizmet Kapsamı</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-lg">
            {services.map((s) => (
              <div key={s.title} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col gap-space-sm">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-headline-sm">{s.icon}</span>
                </div>
                <div className="font-headline-sm text-headline-sm font-bold text-on-surface">{s.title}</div>
                <div className="font-body-sm text-body-sm text-secondary leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-margin pb-space-2xl">
          <div className="bg-gradient-to-r from-inverse-surface to-secondary/30 rounded-2xl p-space-2xl flex flex-col md:flex-row items-center gap-space-xl shadow-2xl">
            <div className="flex-1 flex flex-col gap-space-md">
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-surface-bright">Portföyünüzü Büyütelim</h2>
              <p className="font-body-lg text-body-lg text-surface-dim/80">Mülklerinizin getirini maksimize etmek için ücretsiz ön görüşme talep edin.</p>
            </div>
            <Link href="/iletisim" className="px-space-2xl py-space-md rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-xl text-label-lg font-bold transition-all shadow-lg flex items-center gap-space-sm whitespace-nowrap">
              <span className="material-symbols-outlined text-body-lg">call</span>
              Ücretsiz Görüşme
            </Link>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
