import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Uzman Danışman Ekibimiz | Üçüzler Emlak',
  description: 'Lisanslı gayrimenkul danışmanlarımızla tanışın. Bölge uzmanları, hukuk ve değerleme ekibimiz.',
};

const consultants = [
  {
    name: 'Mustafa AÇIKYÜREK',
    title: 'Kurucu & Genel Müdür',
    specialty: 'Lüks Konut & Ticari Gayrimenkul',
    exp: '15 Yıl',
    phone: '+90 545 559 62 12',
    whatsapp: '905455596212',
    regions: ['Kayseri'],
    certifications: ['SPK Lisanslı', 'TTYD Üyesi'],
    icon: 'person',
  },
  {
    name: 'Satış Danışmanları',
    title: 'Konut & Kiralama Ekibi',
    specialty: 'Konut Alım-Satım & Kiralama',
    exp: '5-10 Yıl',
    phone: '+90 545 559 62 12',
    whatsapp: '905455596212',
    regions: ['Kayseri Merkez', 'Melikgazi', 'Kocasinan'],
    certifications: ['Taşınmaz Ticareti Yetki', 'Lisanslı Danışman'],
    icon: 'groups',
  },
  {
    name: 'Hukuk Birimi',
    title: 'Gayrimenkul Hukuku',
    specialty: 'Tapu, KMK ve Mevzuat',
    exp: '10+ Yıl',
    phone: '+90 545 559 62 12',
    whatsapp: '905455596212',
    regions: ['Kayseri'],
    certifications: ['Baro Üyesi', 'Gayrimenkul Hukuku Uzmanı'],
    icon: 'gavel',
  },
  {
    name: 'Değerleme Uzmanları',
    title: 'Ekspertiz & Analiz',
    specialty: 'Piyasa Değer Analizi',
    exp: '8+ Yıl',
    phone: '+90 545 559 62 12',
    whatsapp: '905455596212',
    regions: ['Kayseri'],
    certifications: ['SPK Değerleme Lisansı', 'UDES Sertifikalı'],
    icon: 'analytics',
  },
];

const whyUs = [
  { icon: 'verified', title: 'Lisanslı & Yetkili', desc: 'Tüm danışmanlarımız Taşınmaz Ticareti Yetki Belgesi sahibidir.' },
  { icon: 'psychology', title: 'Bölge Uzmanı', desc: 'Her danışmanımız kendi bölgesinde derin pazar bilgisine sahiptir.' },
  { icon: 'support_agent', title: '7/24 Erişim', desc: 'Danışmanlarımıza WhatsApp ve telefon ile her zaman ulaşabilirsiniz.' },
  { icon: 'handshake', title: 'Şeffaf İlişki', desc: 'Komisyon, süreç ve belgeler konusunda tam şeffaflık.' },
];

export default function DanismanlarPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">

        <section className="relative bg-inverse-surface text-surface py-space-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-inverse-surface via-inverse-surface/95 to-secondary/20" />
          <div className="relative z-10 max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">groups</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">Ekibimiz</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl lg:text-[3rem] font-extrabold text-surface-bright tracking-tight leading-tight mb-space-md max-w-3xl">
              Uzman Danışman Ekibimiz
            </h1>
            <p className="font-body-xl text-body-xl text-surface-dim/80 max-w-2xl leading-relaxed">
              Lisanslı ve sertifikalı danışmanlarımız, gayrimenkul alım-satım sürecinizde sizi adım adım destekler.
            </p>
          </div>
        </section>

        {/* Why Us */}
        <section className="w-full bg-surface-container-lowest shadow-sm py-space-xl">
          <div className="max-w-7xl mx-auto px-margin grid grid-cols-2 md:grid-cols-4 gap-space-lg">
            {whyUs.map((w) => (
              <div key={w.title} className="flex flex-col items-center text-center gap-space-xs p-space-md">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-headline-sm">{w.icon}</span>
                </div>
                <div className="font-label-lg text-label-lg font-bold text-on-surface">{w.title}</div>
                <div className="font-body-sm text-body-sm text-secondary text-center">{w.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Team Cards */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="text-center mb-space-xl">
            <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface">Danışmanlarımız</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {consultants.map((c) => (
              <div key={c.name} className="bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col gap-space-md">
                <div className="flex items-start gap-space-md">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-fixed/30 to-secondary-fixed/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-[2.5rem]">{c.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-headline-sm text-headline-sm font-bold text-on-surface">{c.name}</div>
                    <div className="font-label-md text-label-md text-primary font-semibold">{c.title}</div>
                    <div className="font-body-sm text-body-sm text-secondary mt-1">{c.specialty}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-space-xs">
                  {c.certifications.map((cert) => (
                    <span key={cert} className="px-space-sm py-1 rounded-full bg-primary-fixed/15 text-primary font-label-sm text-label-sm font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">verified</span>
                      {cert}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1">
                  {c.regions.map((r) => (
                    <span key={r} className="px-2 py-0.5 rounded bg-surface-container-low text-secondary font-label-sm text-[12px] flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">location_on</span>
                      {r}
                    </span>
                  ))}
                </div>
                <div className="flex gap-space-sm border-t border-surface-container-high pt-space-md">
                  <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="flex-1 py-2 rounded-lg bg-surface-container-low hover:bg-primary hover:text-on-primary text-on-surface font-label-md font-bold transition-all flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-label-md">call</span>
                    Ara
                  </a>
                  <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 rounded-lg bg-green-50 hover:bg-green-500 hover:text-white text-green-700 font-label-md font-bold transition-all flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-label-md">chat</span>
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
