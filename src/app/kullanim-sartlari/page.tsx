import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Kullanım Şartları | Üçüzler Emlak',
  description: 'Üçüzler Emlak web sitesi ve hizmetleri kullanım şartları ve koşulları.',
};

const sections = [
  {
    num: '1',
    title: 'Genel Hükümler',
    content: `Bu kullanım şartları ("Şartlar"), Üçüzler Emlak Danışmanlığı & Bina Yönetimi ("Şirket") tarafından işletilen ucuzleremlak.com web sitesini kullanan tüm ziyaretçiler ve kullanıcılar için geçerlidir. Siteye erişimle birlikte bu şartları kabul etmiş sayılırsınız.`,
  },
  {
    num: '2',
    title: 'Hizmetin Kapsamı',
    content: `Web sitemiz, gayrimenkul ilan listeleme, emlak danışmanlık hizmetleri tanıtımı ve bina yönetimi hizmetleri hakkında bilgi sunmak amacıyla hizmet vermektedir. İlan bilgileri bilgilendirme amaçlı olup resmi gayrimenkul satış vaadi niteliği taşımamaktadır.`,
  },
  {
    num: '3',
    title: 'Kullanıcı Yükümlülükleri',
    content: `Web sitemizi kullanırken:
• Yanlış, yanıltıcı veya eksik bilgi vermemekle,
• Sitenin güvenliğini veya işleyişini bozacak faaliyetlerden kaçınmakla,
• Diğer kullanıcıların kişisel verilerine izinsiz erişmemekle,
• Telif hakkı ve fikri mülkiyet haklarına saygı göstermekle
yükümlüsünüz.`,
  },
  {
    num: '4',
    title: 'Fikri Mülkiyet Hakları',
    content: `Web sitesinde yer alan tüm içerik, tasarım, metin, grafik, logo ve yazılımlar Üçüzler Emlak'a aittir ve telif hakkı yasalarıyla korunmaktadır. İzin alınmadan kopyalanamaz, dağıtılamaz veya ticari amaçla kullanılamaz.`,
  },
  {
    num: '5',
    title: 'İlan Bilgilerinin Doğruluğu',
    content: `İlan fiyatları, alan bilgileri ve özellikleri piyasa koşullarına göre değişebilir. Şirket, ilan bilgilerinin doğruluğu için azami özen göstermekle birlikte, olası hatalardan doğan zararlardan sorumlu tutulamaz. Kesin bilgi için danışmanlarımızla iletişime geçiniz.`,
  },
  {
    num: '6',
    title: 'Sorumluluk Sınırı',
    content: `Şirket; web sitesine erişilememesi, içerik hataları, teknik arızalar veya üçüncü taraf bağlantılarından doğan zararlardan sorumlu değildir. Site "olduğu gibi" sunulmaktadır.`,
  },
  {
    num: '7',
    title: 'Gizlilik ve Kişisel Veriler',
    content: `Kişisel verilerinizin işlenmesi KVKK Aydınlatma Metni kapsamında yürütülmektedir. Detaylı bilgi için /kvkk sayfasını inceleyiniz.`,
  },
  {
    num: '8',
    title: 'Değişiklikler',
    content: `Şirket, kullanım şartlarını önceden haber vermeksizin değiştirme hakkını saklı tutar. Güncel şartlar her zaman bu sayfada yayımlanacaktır. Siteyi kullanmaya devam etmeniz, değişiklikleri kabul ettiğiniz anlamına gelir.`,
  },
  {
    num: '9',
    title: 'Uygulanacak Hukuk ve Yetki',
    content: `Bu Şartlar Türk Hukukuna tabidir. Anlaşmazlıklarda Kayseri Mahkemeleri ve İcra Daireleri yetkilidir.`,
  },
];

export default function KullanimSartlariPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">
        <section className="bg-inverse-surface text-surface py-space-xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">gavel</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">Yasal</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl font-extrabold text-surface-bright">Kullanım Şartları</h1>
            <p className="font-body-lg text-body-lg text-surface-dim/70 mt-space-sm">Son Güncelleme: Ekim 2024</p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-margin py-space-2xl">
          <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-space-xl flex flex-col gap-space-xl">
            <div className="p-space-md bg-primary-fixed/10 rounded-xl border-l-4 border-primary">
              <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                Bu sayfayı dikkatlice okuyunuz. Siteyi kullanarak aşağıdaki şartları kabul etmiş olursunuz.
              </p>
            </div>
            {sections.map((s) => (
              <div key={s.num} className="flex gap-space-md">
                <div className="w-10 h-10 rounded-full bg-primary-fixed/20 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="font-bold text-primary">{s.num}</span>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">{s.title}</h2>
                  <p className="font-body-md text-body-md text-secondary leading-relaxed whitespace-pre-line">{s.content}</p>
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
