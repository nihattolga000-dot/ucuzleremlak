import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Hakkımızda | Üçüzler Emlak',
  description: '15 yılı aşkın tecrübesiyle Üçüzler Emlak hakkında bilgi alın. Misyonumuz, vizyonumuz ve uzman ekibimiz.',
};

const stats = [
  { icon: 'home_work', value: '850+', label: 'Tamamlanan Portföy' },
  { icon: 'handshake', value: '1.200+', label: 'Mutlu Müşteri' },
  { icon: 'workspace_premium', value: '15+', label: 'Yıllık Tecrübe' },
  { icon: 'location_city', value: '1', label: 'Şehirde Hizmet' },
];

const team = [
  { name: 'Mustafa AÇIKYÜREK', title: 'Kurucu & Genel Müdür', icon: 'person', desc: '15 yıllık sektör deneyimiyle lüks konut ve ticari gayrimenkul uzmanı.' },
  { name: 'Emlak Danışmanları', title: 'Satış & Kiralama Ekibi', icon: 'groups', desc: 'Lisanslı danışmanlardan oluşan, bölge uzmanı ekibimiz.' },
  { name: 'Hukuk Birimi', title: 'Tapu & Mevzuat', icon: 'gavel', desc: 'Tüm tapu ve hukuki işlemlerde uzman avukat desteği.' },
  { name: 'Değerleme Uzmanları', title: 'Ekspertiz & Analiz', icon: 'analytics', desc: 'SPK lisanslı değerleme uzmanlarıyla piyasa analizi.' },
];

const values = [
  { icon: 'verified_user', title: 'Şeffaflık', desc: 'Her işlem adımında açık, dürüst ve şeffaf iletişim ilkemizi koruyoruz.' },
  { icon: 'star', title: 'Kalite', desc: 'Sunduğumuz her portföyü titizlikle seçer, yerinde ekspertizden geçiririz.' },
  { icon: 'security', title: 'Güvenilirlik', desc: 'Resmi lisans ve yetki belgelerimizle güvenli gayrimenkul danışmanlığı.' },
  { icon: 'support_agent', title: 'Müşteri Odaklılık', desc: 'Müşterilerimizin beklentisini merkeze alarak en iyi çözümü sunarız.' },
];

export default function HakkimizdaPage() {
  return (
    <>
      <SiteHeader activeNav="kurumsal" />
      <main className="w-full pt-20 bg-surface min-h-screen">

        {/* Hero */}
        <section className="relative w-full overflow-hidden bg-inverse-surface text-surface py-space-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-inverse-surface via-inverse-surface/95 to-secondary/20" />
          <div className="relative z-10 max-w-7xl mx-auto px-margin flex flex-col items-start gap-space-md">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 backdrop-blur-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">real_estate_agent</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">15+ Yıllık Tecrübe</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl lg:text-[3rem] font-extrabold text-surface-bright tracking-tight leading-tight max-w-3xl">
              Türkiye'nin En Güvenilir<br />
              <span className="bg-gradient-to-r from-primary-fixed via-surface-bright to-tertiary-fixed bg-clip-text text-transparent">Emlak Danışmanlık Firması</span>
            </h1>
            <p className="font-body-xl text-body-xl text-surface-dim/80 max-w-2xl leading-relaxed">
              2009 yılından bu yana Kayseri'de lüks konut, ticari gayrimenkul ve bina yönetimi alanında güvenilir ve şeffaf hizmet veriyoruz.
            </p>
            <div className="flex gap-space-md flex-wrap mt-space-sm">
              <Link href="/iletisim" className="px-space-xl py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg font-bold transition-all shadow-lg flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-body-md">call</span>
                Bize Ulaşın
              </Link>
              <Link href="/#detayli-filtre" className="px-space-xl py-space-sm rounded-lg bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-bright font-label-lg font-semibold transition-colors flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-body-md">search</span>
                İlan Ara
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="w-full bg-surface-container-lowest shadow-sm py-space-xl">
          <div className="max-w-7xl mx-auto px-margin grid grid-cols-2 md:grid-cols-4 gap-space-lg">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-space-xs text-center p-space-md">
                <div className="w-14 h-14 rounded-xl bg-primary-fixed/20 flex items-center justify-center mb-1">
                  <span className="material-symbols-outlined text-primary text-headline-md">{s.icon}</span>
                </div>
                <div className="font-headline-xl text-headline-xl font-extrabold text-on-surface">{s.value}</div>
                <div className="font-body-sm text-body-sm text-secondary">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Hikayemiz */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-2xl items-center">
            <div className="flex flex-col gap-space-md">
              <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-widest">Hikayemiz</span>
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface leading-tight">
                2009'dan Bu Yana Sizinle
              </h2>
              <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
                Üçüzler Emlak, Mustafa AÇIKYÜREK tarafından 2009 yılında Kayseri'de kurulmuştur. Başlangıçta yerel konut pazarına odaklanan firmamız, yıllar içinde lüks ve prestijli segmentte Türkiye'nin önde gelen emlak danışmanlık firmalarından biri haline gelmiştir.
              </p>
              <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
                            Kayseri merkezli operasyonlarımızla, Kayseri'nin tüm ilçelerinde aktif olarak hizmet vermeye devam ediyoruz. Taşınmaz Ticareti Yetki Belgesi ile faaliyet gösteren firmamız, tüm işlemlerinizde hukuki güvence sağlar.
              </p>
              <div className="flex items-center gap-space-sm pt-space-sm">
                <span className="material-symbols-outlined text-tertiary text-headline-sm">verified_user</span>
                <span className="font-label-lg text-label-lg font-bold text-on-surface">Yetki Belgesi No: 3401928</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-space-md">
              {values.map((v) => (
                <div key={v.title} className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-xs">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-headline-sm">{v.icon}</span>
                  </div>
                  <div className="font-label-lg text-label-lg font-bold text-on-surface">{v.title}</div>
                  <div className="font-body-sm text-body-sm text-secondary leading-relaxed">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ekibimiz */}
        <section className="w-full bg-surface-container-low/50 py-space-2xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="text-center mb-space-xl">
              <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-widest">Ekibimiz</span>
              <h2 className="font-headline-xl text-headline-xl font-extrabold text-on-surface mt-space-xs">Uzman Kadromuz</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
              {team.map((m) => (
                <div key={m.name} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center gap-space-sm">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-fixed/30 to-secondary-fixed/30 flex items-center justify-center mb-space-xs">
                    <span className="material-symbols-outlined text-primary text-[2.5rem]">{m.icon}</span>
                  </div>
                  <div className="font-headline-sm text-headline-sm font-bold text-on-surface">{m.name}</div>
                  <div className="font-label-md text-label-md text-primary font-semibold">{m.title}</div>
                  <div className="font-body-sm text-body-sm text-secondary">{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-margin py-space-2xl">
          <div className="bg-gradient-to-r from-inverse-surface via-inverse-surface to-secondary/30 rounded-2xl p-space-2xl text-center flex flex-col items-center gap-space-md shadow-2xl">
            <span className="material-symbols-outlined text-tertiary-fixed text-[3rem]">handshake</span>
            <h2 className="font-headline-xl text-headline-xl font-extrabold text-surface-bright">Birlikte Çalışalım</h2>
            <p className="font-body-lg text-body-lg text-surface-dim/80 max-w-xl">Gayrimenkul alım, satım veya kiralama konularında uzman danışmanlarımızla görüşmek için bize ulaşın.</p>
            <Link href="/iletisim" className="px-space-2xl py-space-md rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-xl text-label-lg font-bold transition-all shadow-lg flex items-center gap-space-sm">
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
