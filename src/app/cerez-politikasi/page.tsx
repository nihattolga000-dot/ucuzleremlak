import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Çerez Politikası | Üçüzler Emlak',
  description: 'Üçüzler Emlak web sitesinin çerez (cookie) politikası ve kullanıcı gizliliği.',
};

const cookieTypes = [
  {
    icon: 'settings',
    type: 'Zorunlu Çerezler',
    desc: 'Web sitesinin temel işlevselliği için gereklidir. Oturum yönetimi ve güvenlik çerezleri bu kategoriye girer. Devre dışı bırakılamaz.',
    color: 'text-primary',
    bg: 'bg-primary-fixed/10',
    examples: ['session_id', 'csrf_token', 'auth_state'],
  },
  {
    icon: 'analytics',
    type: 'Analitik Çerezler',
    desc: 'Ziyaretçi sayısı, sayfa görüntüleme ve benzeri istatistiksel veriler için kullanılır. Anonim tutulur.',
    color: 'text-tertiary',
    bg: 'bg-tertiary-fixed/10',
    examples: ['_ga', '_gid', '_gat'],
  },
  {
    icon: 'tune',
    type: 'Tercih Çerezleri',
    desc: 'Kullanıcı tercihlerini (dil, bölge, filtre ayarları) hatırlamak için kullanılır.',
    color: 'text-secondary',
    bg: 'bg-secondary-fixed/20',
    examples: ['pref_currency', 'pref_view', 'search_history'],
  },
  {
    icon: 'campaign',
    type: 'Pazarlama Çerezleri',
    desc: 'Yeniden hedefleme ve reklam optimizasyonu için kullanılır. Yalnızca onayınız halinde etkinleştirilir.',
    color: 'text-on-surface-variant',
    bg: 'bg-surface-container-high',
    examples: ['_fbp', 'ads_id'],
  },
];

export default function CerezPolitikasiPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">
        <section className="bg-inverse-surface text-surface py-space-xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">cookie</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">Çerez Politikası</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl font-extrabold text-surface-bright">Çerez (Cookie) Politikası</h1>
            <p className="font-body-lg text-body-lg text-surface-dim/70 mt-space-sm">Son Güncelleme: Ekim 2024</p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-margin py-space-2xl flex flex-col gap-space-xl">

          <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-space-xl">
            <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-space-md">Çerez Nedir?</h2>
            <p className="font-body-md text-body-md text-secondary leading-relaxed">
              Çerezler, web sitemizi ziyaret ettiğinizde tarayıcınıza yerleştirilen küçük metin dosyalarıdır. Web sitemizin düzgün çalışması, tercihlerinizin hatırlanması ve site kullanımını analiz etmek amacıyla çerezlerden yararlanıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-lg">
            {cookieTypes.map((ct) => (
              <div key={ct.type} className={`rounded-2xl p-space-lg flex flex-col gap-space-sm border border-surface-container-high ${ct.bg}`}>
                <div className="flex items-center gap-space-sm">
                  <span className={`material-symbols-outlined text-headline-sm ${ct.color}`}>{ct.icon}</span>
                  <span className={`font-label-lg text-label-lg font-bold ${ct.color}`}>{ct.type}</span>
                </div>
                <p className="font-body-sm text-body-sm text-secondary leading-relaxed">{ct.desc}</p>
                <div className="flex flex-wrap gap-1 pt-space-xs">
                  {ct.examples.map((e) => (
                    <code key={e} className="px-2 py-0.5 rounded bg-surface-container-lowest font-mono text-[11px] text-on-surface">{e}</code>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-space-xl flex flex-col gap-space-lg">
            {[
              { title: 'Çerezleri Nasıl Kontrol Edebilirsiniz?', content: 'Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilir veya silebilirsiniz. Ancak bu durumda web sitemizin bazı özellikleri düzgün çalışmayabilir. Çoğu tarayıcı "Ayarlar > Gizlilik" menüsünden çerez yönetimine ulaşmanızı sağlar.' },
              { title: 'Üçüncü Taraf Çerezleri', content: 'Google Analytics gibi analitik araçlar, kendi çerez politikaları kapsamında veri toplayabilir. Bu çerezlerin yönetimi için ilgili üçüncü tarafın gizlilik politikasını incelemenizi öneririz.' },
              { title: 'Politika Değişiklikleri', content: 'Bu çerez politikası gerektiğinde güncellenebilir. Önemli değişiklikler web sitemizde duyurulacaktır. Son güncelleme tarihini sayfanın üst kısmında bulabilirsiniz.' },
              { title: 'İletişim', content: 'Çerez politikamızla ilgili sorularınız için info@ucuzleremlak.com adresine ulaşabilirsiniz.' },
            ].map((s) => (
              <div key={s.title}>
                <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-space-xs">{s.title}</h2>
                <p className="font-body-md text-body-md text-secondary leading-relaxed">{s.content}</p>
              </div>
            ))}
          </div>

        </section>
      </main>
      <SiteFooter />
    </>
  );
}
