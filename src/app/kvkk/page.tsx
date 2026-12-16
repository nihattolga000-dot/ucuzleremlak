import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni | Üçüzler Emlak',
  description: '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Üçüzler Emlak aydınlatma metni.',
};

export default function KVKKPage() {
  return (
    <>
      <SiteHeader />
      <main className="w-full pt-20 bg-surface min-h-screen">
        <section className="bg-inverse-surface text-surface py-space-xl">
          <div className="max-w-7xl mx-auto px-margin">
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/10 mb-space-md">
              <span className="material-symbols-outlined text-tertiary-fixed text-label-md">privacy_tip</span>
              <span className="font-label-md text-label-md text-tertiary-fixed font-bold uppercase tracking-widest">KVKK</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl font-extrabold text-surface-bright">Kişisel Verilerin Korunması Aydınlatma Metni</h1>
            <p className="font-body-lg text-body-lg text-surface-dim/70 mt-space-sm">Son Güncelleme: Ekim 2024</p>
          </div>
        </section>
        <section className="max-w-4xl mx-auto px-margin py-space-2xl">
          <div className="bg-surface-container-lowest rounded-2xl shadow-sm p-space-xl flex flex-col gap-space-xl">

            <div className="p-space-md bg-primary-fixed/10 rounded-xl border-l-4 border-primary">
              <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                Üçüzler Emlak Danışmanlığı olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında kişisel verilerinizin güvenliği ve gizliliği konusundaki hassasiyetimizi paylaşmak istiyoruz.
              </p>
            </div>

            {[
              {
                title: '1. Veri Sorumlusu',
                content: `KVKK kapsamında veri sorumlusu; Üçüzler Emlak Danışmanlığı & Bina Yönetimi (Yetki Belgesi No: 3401928) Kayseri / Türkiye. İletişim: info@ucuzleremlak.com`,
              },
              {
                title: '2. Hangi Kişisel Veriler İşlenmektedir?',
                content: `Tarafınızca paylaşılan ve/veya web sitemiz üzerinden toplanan kişisel veriler şunlardır:
• Ad, soyad ve iletişim bilgileri (telefon, e-posta)
• İlan arama tercihleri ve filtreleme geçmişi
• IP adresi ve cihaz/tarayıcı bilgileri (çerezler aracılığıyla)
• Gönderilen iletişim formları ve mesajlar`,
              },
              {
                title: '3. Kişisel Verilerin İşlenme Amaçları',
                content: `Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:
• Gayrimenkul danışmanlık hizmetlerini sunmak
• İlan talep ve tekliflerinizi değerlendirmek
• Size uygun mülk önerilerinde bulunmak
• Yasal yükümlülüklerimizi yerine getirmek
• Web sitesi güvenliğini ve kullanım istatistiklerini analiz etmek`,
              },
              {
                title: '4. Kişisel Verilerin Aktarımı',
                content: `Kişisel verileriniz; zorunlu hukuki yükümlülükler kapsamında ilgili kamu kurumları ile, hizmet alınan iş ortakları ile (veri güvenliği sözleşmesi kapsamında) ve açık rızanız halinde üçüncü taraflarla paylaşılabilir. Verileriniz yurt dışına aktarılmamaktadır.`,
              },
              {
                title: '5. Kişisel Verilerin Saklanma Süresi',
                content: `Kişisel verileriniz, işlenme amacının gerektirdiği süre boyunca ve yasal zorunluluklar çerçevesinde saklanmaktadır. Hizmet ilişkisinin sona ermesinin ardından veriler 10 yıl süreyle arşivlenmekte, akabinde güvenli biçimde imha edilmektedir.`,
              },
              {
                title: '6. Kişisel Veri Sahibinin Hakları',
                content: `KVKK madde 11 kapsamında aşağıdaki haklara sahipsiniz:
• Kişisel verilerinizin işlenip işlenmediğini öğrenme
• İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme
• Yurt içi/yurt dışı aktarımları öğrenme
• Eksik veya yanlış işlenmişse düzeltilmesini isteme
• Koşulların oluşması halinde silinmesini veya yok edilmesini isteme
• İşlemeye itiraz etme
• Otomatik sistemlerle analiz edilmesi sonucu aleyhinize çıkan karara itiraz etme`,
              },
              {
                title: '7. İletişim',
                content: `Kişisel verilerinizle ilgili başvuru ve taleplerinizi info@ucuzleremlak.com adresine e-posta göndererek veya merkez ofisimize yazılı başvuru yaparak iletebilirsiniz. Başvurular 30 gün içinde sonuçlandırılır.`,
              },
            ].map((section) => (
              <div key={section.title} className="flex flex-col gap-space-sm">
                <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">{section.title}</h2>
                <p className="font-body-md text-body-md text-secondary leading-relaxed whitespace-pre-line">{section.content}</p>
              </div>
            ))}

          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
