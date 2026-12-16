import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Site & Tesis Yönetimi | Üçüzler Emlak',
  description: 'Kat mülkiyeti hukuku uyumlu, şeffaf site ve tesis yönetimi. Aidat, teknik bakım ve güvenlik hizmetleri.',
};

const features = [
  { icon: 'gavel', title: 'Hukuki Altyapı', desc: 'KMK ve tüm ilgili mevzuata %100 uyumlu işletme ve yönetim planı hazırlıyoruz.' },
  { icon: 'account_balance_wallet', title: 'Şeffaf Muhasebe', desc: 'Online raporlama ve bağımsız denetlenebilir banka entegrasyonu ile tam şeffaflık.' },
  { icon: 'engineering', title: '7/24 Teknik Servis', desc: 'Asansör, jeneratör, hidrofor ve peyzaj periyodik bakımı ile arıza müdahalesi.' },
  { icon: 'security', title: 'Güvenlik Yönetimi', desc: 'Profesyonel güvenlik kadrosu ve kamera sistemi entegrasyonu.' },
  { icon: 'cleaning_services', title: 'Temizlik & Bakım', desc: 'Ortak alan temizliği, bahçe bakımı ve periyodik dezenfeksiyon hizmetleri.' },
  { icon: 'payments', title: 'Aidat Yönetimi', desc: 'Dijital tahsilat, gecikme takibi ve bütçe planlaması.' },
];

const packages = [
  {
    name: 'Temel Paket',
    desc: 'Küçük apartmanlar için',
    features: ['Aidat tahsilatı', 'Aylık muhasebe raporu', 'Teknik arıza bildirimi', 'E-posta destek'],
    highlighted: false,
  },
  {
    name: 'Profesyonel Paket',
    desc: 'Siteler & rezidanslar için',
    features: ['Tüm Temel özellikler', '7/24 teknik servis', 'Güvenlik yönetimi', 'Peyzaj & temizlik', 'Aylık yönetim kurulu raporu'],
    highlighted: true,
  },
  {
    name: 'Kurumsal Paket',
    desc: 'Plaza & AVM yönetimi',
    features: ['Tüm Profesyonel özellikler', 'Özel muhasebe müdürü', 'Hukuki danışmanlık', 'Yatırım/kiracı yönetimi', 'Yıllık denetim raporu'],
    highlighted: false,
  },
];

export default function BinaYonetimiPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">

        {/* Hero */}
        <section className="relative bg-inverse-surface text-surface py-space-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-inverse-surface via-inverse-surface/95 to-secondary/20" />
          <div className="relative z-10 max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">shield_with_house</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">Hizmetlerimiz</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl lg:text-[3rem] font-extrabold text-surface-bright tracking-tight leading-tight mb-space-md max-w-3xl">
              Site &amp; Tesis Yönetimi
            </h1>
            <p className="font-body-xl text-body-xl text-surface-dim/80 max-w-2xl leading-relaxed mb-space-xl">
              Siteniz, rezidansınız veya plazanız için Kat Mülkiyeti Hukuku tam uyumu, şeffaf dijital aidat yönetimi ve 7/24 teknik bakım.
            </p>
            <div className="flex gap-space-md flex-wrap">
              <a href="https://ucuzlerbinayonetimi.com" target="_blank" rel="noopener noreferrer" className="px-space-xl py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg font-bold transition-all shadow-lg flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-body-md">open_in_new</span>
                Bina Yönetim Portalı
              </a>
              <Link href="/iletisim" className="px-space-xl py-space-sm rounded-lg bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-bright font-label-lg font-semibold transition-colors flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-body-md">description</span>
                Teklif Al
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="text-center mb-space-xl">
            <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-widest">Kapsamlı Hizmet</span>
            <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface mt-space-xs">Tam Entegre Yönetim Çözümü</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-lg">
            {features.map((f) => (
              <div key={f.title} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col gap-space-sm">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-headline-sm">{f.icon}</span>
                </div>
                <div className="font-headline-sm text-headline-sm font-bold text-on-surface">{f.title}</div>
                <div className="font-body-sm text-body-sm text-secondary leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section className="w-full bg-surface-container-low/50 py-space-2xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="text-center mb-space-xl">
              <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-widest">Paketler</span>
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface mt-space-xs">Size Uygun Çözümü Seçin</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
              {packages.map((pkg) => (
                <div key={pkg.name} className={`rounded-2xl p-space-xl flex flex-col gap-space-md shadow-sm transition-all hover:shadow-xl ${pkg.highlighted ? 'bg-inverse-surface text-surface border-2 border-primary' : 'bg-surface-container-lowest border border-surface-container-high'}`}>
                  {pkg.highlighted && <span className="inline-flex items-center gap-1 px-space-sm py-1 rounded-full bg-primary-fixed/20 text-primary font-label-sm font-bold self-start text-label-sm">⭐ En Popüler</span>}
                  <div>
                    <div className={`font-headline-md text-headline-md font-bold ${pkg.highlighted ? 'text-surface-bright' : 'text-on-surface'}`}>{pkg.name}</div>
                    <div className={`font-body-sm text-body-sm ${pkg.highlighted ? 'text-surface-dim/70' : 'text-secondary'}`}>{pkg.desc}</div>
                  </div>
                  <ul className="flex flex-col gap-space-xs">
                    {pkg.features.map((feat) => (
                      <li key={feat} className={`flex items-center gap-space-xs font-body-md text-body-md ${pkg.highlighted ? 'text-surface-dim/90' : 'text-secondary'}`}>
                        <span className="material-symbols-outlined text-tertiary-fixed text-label-md">check_circle</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Link href="/iletisim" className={`mt-auto w-full py-space-sm rounded-lg font-label-lg font-bold transition-all flex items-center justify-center gap-space-xs ${pkg.highlighted ? 'bg-primary-container hover:bg-primary text-on-primary shadow-lg' : 'bg-surface-container-low hover:bg-inverse-surface hover:text-surface text-on-surface'}`}>
                    Teklif İste
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
