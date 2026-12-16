import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="w-full bg-inverse-surface text-inverse-on-surface mt-space-2xl">
      <div className="max-w-7xl mx-auto px-margin py-space-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl pb-space-xl border-b border-surface-dim/10">
          <div className="lg:col-span-2 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-10 h-10 rounded-lg bg-surface-container-lowest/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-inverse-primary text-headline-sm">domain</span>
              </div>
              <span className="font-headline-sm text-headline-sm uppercase tracking-tight text-surface-bright font-bold">ÜÇÜZLER EMLAK</span>
            </div>
            <p className="font-body-md text-body-md text-surface-dim/80 max-w-sm">Lüks konut, kurumsal gayrimenkul ve modern bina yönetimi danışmanlığında şeffaf, güvenilir ve prestijli çözümler.</p>
            <div className="flex items-center gap-space-sm mt-space-sm">
              <span className="material-symbols-outlined text-tertiary-fixed">verified_user</span>
              <span className="font-label-md text-label-md text-surface-dim">Taşınmaz Ticareti Yetki Belgesi: No 3401928</span>
            </div>
            <div className="flex items-center gap-space-sm">
              <Link className="inline-flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-surface-container-lowest/10 text-surface-bright hover:bg-surface-container-lowest/20 transition-colors" href="tel:+905455596212">
                <span className="material-symbols-outlined text-tertiary-fixed">support_agent</span>
                <span className="font-label-lg text-label-lg font-bold">+90 545 559 62 12</span>
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-surface-bright mb-space-xs font-semibold">Portföy</span>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/?status=Satılık#detayli-filtre">Lüks Konut &amp; Rezidans</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/?status=Kiralık#detayli-filtre">Kiralık Daire &amp; Villa</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/?category=Ticari#detayli-filtre">Ticari Gayrimenkul &amp; Plaza</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/?category=Arsa#detayli-filtre">Yatırımlık Arsa &amp; Proje Alanı</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/?type=Villa#detayli-filtre">Markalı Prestij Projeleri</Link>
          </div>
          <div className="flex flex-col gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-surface-bright mb-space-xs font-semibold">Hizmetlerimiz</span>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/hizmetler/bina-yonetimi">Site &amp; Tesis Yönetimi</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/hizmetler/tapu-hukuku">Tapu &amp; Gayrimenkul Hukuku</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/hizmetler/ekspertiz">Ekspertiz ve Değerleme</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/hizmetler/portfoy-yonetimi">Özel Varlık &amp; Portföy Yönetimi</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/hizmetler/danismanlar">Uzman Danışman Ekibimiz</Link>
          </div>
          <div className="flex flex-col gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-surface-bright mb-space-xs font-semibold">Kurumsal &amp; Destek</span>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/hakkimizda">Hakkımızda</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/iletisim">İletişim &amp; Lokasyonlar</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/kvkk">KVKK Aydınlatma Metni</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/cerez-politikasi">Çerez Politikası</Link>
            <Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" href="/kullanim-sartlari">Kullanım Şartları</Link>
          </div>
        </div>
        <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md">
          <span className="font-body-sm text-body-sm text-surface-dim/60">© 2024 Üçüzler Emlak Danışmanlığı &amp; Bina Yönetimi. Tüm hakları saklıdır.</span>
          <div className="flex items-center gap-space-md">
            <span className="font-body-sm text-body-sm text-surface-dim/60">Kayseri</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
