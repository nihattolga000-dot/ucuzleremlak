import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'İletişim | Üçüzler Emlak',
  description: 'Üçüzler Emlak iletişim bilgileri. Kayseri merkez ofisimize ulaşın. Telefon, WhatsApp ve e-posta ile iletişim.',
};

const offices = [
  {
    city: 'Kayseri',
    title: 'Merkez Ofis',
    address: 'Mimarsinan Mah. Atatürk Bulvarı No:42, Melikgazi / Kayseri',
    phone: '+90 545 559 62 12',
    whatsapp: '905455596212',
    email: 'info@ucuzleremlak.com',
    hours: 'Pzt–Cuma: 09:00–18:30 | Cmt: 10:00–15:00',
    icon: 'location_city',
    primary: true,
  },
];

const contactMethods = [
  { icon: 'call', label: 'Telefon', value: '+90 545 559 62 12', href: 'tel:+905455596212', color: 'text-primary' },
  { icon: 'chat', label: 'WhatsApp', value: 'Mesaj Gönder', href: 'https://wa.me/905455596212', color: 'text-green-600' },
  { icon: 'email', label: 'E-Posta', value: 'info@ucuzleremlak.com', href: 'mailto:info@ucuzleremlak.com', color: 'text-secondary' },
];

export default function IletisimPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">

        {/* Hero */}
        <section className="relative bg-inverse-surface text-surface py-space-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-inverse-surface via-inverse-surface/95 to-tertiary/10" />
          <div className="relative z-10 max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 backdrop-blur-md mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">support_agent</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">7/24 Destek</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl lg:text-[3rem] font-extrabold text-surface-bright tracking-tight leading-tight mb-space-md max-w-3xl">
              Bizimle İletişime Geçin
            </h1>
            <p className="font-body-xl text-body-xl text-surface-dim/80 max-w-2xl leading-relaxed">
              Gayrimenkul danışmanlığı, ilan verme veya bina yönetimi konularında uzman ekibimiz size yardımcı olmaya hazır.
            </p>
          </div>
        </section>

        {/* Quick Contact */}
        <section className="w-full bg-surface-container-lowest shadow-sm py-space-xl">
          <div className="max-w-7xl mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {contactMethods.map((m) => (
              <Link
                key={m.label}
                href={m.href}
                {...(m.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-space-md p-space-lg rounded-xl border border-surface-container-high hover:border-primary hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center shrink-0 group-hover:bg-primary-fixed/20 transition-colors">
                  <span className={`material-symbols-outlined text-headline-md ${m.color}`}>{m.icon}</span>
                </div>
                <div>
                  <div className="font-label-sm text-label-sm text-secondary font-bold uppercase">{m.label}</div>
                  <div className="font-headline-sm text-headline-sm font-bold text-on-surface group-hover:text-primary transition-colors">{m.value}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Offices */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="text-center mb-space-xl">
            <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-widest">Ofisimiz</span>
            <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface mt-space-xs">Kayseri Merkez Ofis</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-1 max-w-xl mx-auto gap-space-lg">
            {offices.map((office) => (
              <div key={office.city} className={`bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm flex flex-col gap-space-md transition-all hover:shadow-xl ${office.primary ? 'border-2 border-primary' : 'border border-surface-container-high'}`}>
                {office.primary && (
                  <span className="inline-flex items-center gap-1 px-space-sm py-1 rounded-full bg-primary-fixed text-primary font-label-sm font-bold self-start text-label-sm">
                    <span className="material-symbols-outlined text-label-sm">star</span>
                    Merkez Ofis
                  </span>
                )}
                <div className="flex items-center gap-space-sm">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-headline-sm">{office.icon}</span>
                  </div>
                  <div>
                    <div className="font-headline-sm text-headline-sm font-bold text-on-surface">{office.city}</div>
                    <div className="font-label-sm text-label-sm text-secondary">{office.title}</div>
                  </div>
                </div>
                <div className="flex flex-col gap-space-sm border-t border-surface-container-high pt-space-md">
                  <div className="flex items-start gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-label-md mt-0.5">location_on</span>
                    <span className="font-body-sm text-body-sm text-secondary leading-relaxed">{office.address}</span>
                  </div>
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-label-md">schedule</span>
                    <span className="font-body-sm text-body-sm text-secondary">{office.hours}</span>
                  </div>
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-label-md">email</span>
                    <a href={`mailto:${office.email}`} className="font-body-sm text-body-sm text-primary hover:underline">{office.email}</a>
                  </div>
                </div>
                <div className="flex gap-space-sm pt-space-xs">
                  <a
                    href={`tel:${office.phone.replace(/\s/g, '')}`}
                    className="flex-1 py-space-sm rounded-lg bg-surface-container-low hover:bg-primary hover:text-on-primary text-on-surface font-label-md font-bold transition-all flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-label-md">call</span>
                    Ara
                  </a>
                  <a
                    href={`https://wa.me/${office.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-space-sm rounded-lg bg-green-50 hover:bg-green-500 hover:text-white text-green-700 font-label-md font-bold transition-all flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-label-md">chat</span>
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Map placeholder */}
        <section className="max-w-7xl mx-auto px-margin pb-space-2xl">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-surface-container-high">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48994.097756063!2d35.42878!3d38.73222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152b1573b6a2f3f5%3A0x4af77748b74b8e2f!2sKayseri!5e0!3m2!1str!2str!4v1699000000000!5m2!1str!2str"
              width="100%"
              height="380"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Üçüzler Emlak Kayseri Ofisi"
            />
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
