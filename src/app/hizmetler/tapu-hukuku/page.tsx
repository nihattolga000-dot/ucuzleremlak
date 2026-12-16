import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Tapu & Gayrimenkul Hukuku | Üçüzler Emlak',
  description: 'Tapu işlemleri, gayrimenkul hukuku danışmanlığı ve mevzuat desteği. Güvenli ve şeffaf işlemler.',
};

const services = [
  { icon: 'description', title: 'Tapu Tescil İşlemleri', desc: 'Satış, devir, ipotek ve tapuya tescil gerektiren tüm işlemlerin doğru ve hızlı yürütülmesi.' },
  { icon: 'policy', title: 'Mülkiyet Hukuku Danışmanlığı', desc: 'Gayrimenkul alım-satım sözleşmeleri, kira sözleşmesi incelemesi ve hukuki risk analizi.' },
  { icon: 'account_balance', title: 'Kat Mülkiyeti Hukuku', desc: 'KMK kapsamında kat mülkiyeti kurulumu, yönetim planı ve ortak alan uyuşmazlıkları.' },
  { icon: 'handshake', title: 'Satış Vaadi Sözleşmesi', desc: 'Noter onaylı satış vaadi sözleşmelerinin hazırlanması ve hukuki geçerliliğinin sağlanması.' },
  { icon: 'search', title: 'Tapu Sicil Araştırması', desc: 'İpotek, haciz, şerh ve takyidatların tespiti için kapsamlı tapu sicil sorgulama.' },
  { icon: 'gavel', title: 'İhtilaf & Arabuluculuk', desc: 'Gayrimenkul kaynaklı uyuşmazlıklarda arabuluculuk ve müzakere desteği.' },
];

const steps = [
  { num: '01', title: 'Başvuru', desc: 'Tarafınızla ön görüşme yapılır, hizmet kapsamı belirlenir.' },
  { num: '02', title: 'Belge İnceleme', desc: 'Tapu kayıtları, sözleşmeler ve ilgili belgeler hukuki açıdan incelenir.' },
  { num: '03', title: 'Risk Raporu', desc: 'Tespit edilen riskler ve önerilen çözümler detaylı raporla sunulur.' },
  { num: '04', title: 'İşlem & Tescil', desc: 'Tapu Müdürlüğü işlemleri ve noter tasdikleri eksiksiz tamamlanır.' },
];

export default function TapuHukukuPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">

        <section className="relative bg-inverse-surface text-surface py-space-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-inverse-surface via-inverse-surface/95 to-tertiary/10" />
          <div className="relative z-10 max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">gavel</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">Hizmetlerimiz</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl lg:text-[3rem] font-extrabold text-surface-bright tracking-tight leading-tight mb-space-md max-w-3xl">
              Tapu &amp; Gayrimenkul Hukuku
            </h1>
            <p className="font-body-xl text-body-xl text-surface-dim/80 max-w-2xl leading-relaxed mb-space-xl">
              Gayrimenkul alım, satım ve devir süreçlerinde hukuki güvence. Uzman avukat kadromuzla tapu işlemlerinde sizi koruyoruz.
            </p>
            <Link href="/iletisim" className="px-space-xl py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg font-bold transition-all shadow-lg flex items-center gap-space-xs w-fit">
              <span className="material-symbols-outlined text-body-md">call</span>
              Danışmanlık Al
            </Link>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="text-center mb-space-xl">
            <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface">Hizmet Alanlarımız</h2>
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

        <section className="w-full bg-surface-container-low/50 py-space-2xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="text-center mb-space-xl">
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface">Nasıl Çalışıyoruz?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-space-lg">
              {steps.map((step, i) => (
                <div key={step.num} className="relative flex flex-col items-center text-center gap-space-sm">
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-0.5 bg-surface-container-high" />
                  )}
                  <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center z-10">
                    <span className="font-bold text-on-primary text-label-lg">{step.num}</span>
                  </div>
                  <div className="font-label-lg text-label-lg font-bold text-on-surface">{step.title}</div>
                  <div className="font-body-sm text-body-sm text-secondary">{step.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="bg-gradient-to-r from-inverse-surface to-secondary/30 rounded-2xl p-space-2xl flex flex-col md:flex-row items-center gap-space-xl shadow-2xl">
            <div className="flex-1 flex flex-col gap-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-[3rem]">verified_user</span>
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-surface-bright">Güvenli Gayrimenkul Danışmanlığı</h2>
              <p className="font-body-lg text-body-lg text-surface-dim/80 leading-relaxed">Her alım-satım işleminde tapu, ipotek ve hukuki durum incelememizi yaptırmadan karar vermeyin.</p>
            </div>
            <Link href="/iletisim" className="px-space-2xl py-space-md rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-xl text-label-lg font-bold transition-all shadow-lg flex items-center gap-space-sm whitespace-nowrap">
              <span className="material-symbols-outlined text-body-lg">call</span>
              Hemen İletişime Geç
            </Link>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
