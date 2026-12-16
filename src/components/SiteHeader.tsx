import Link from 'next/link';

interface SiteHeaderProps {
  activeNav?: string;
}

export default function SiteHeader({ activeNav }: SiteHeaderProps) {
  const navLinks = [
    { href: '/?status=Satılık#detayli-filtre', label: 'Satılık', key: 'satilik' },
    { href: '/?status=Kiralık#detayli-filtre', label: 'Kiralık', key: 'kiralik' },
    { href: '/?type=Villa#detayli-filtre', label: 'Projeler & Villa', key: 'projeler' },
    { href: 'https://ucuzlerbinayonetimi.com', label: 'Bina Yönetimi', key: 'bina', external: true },
    { href: '/hakkimizda', label: 'Kurumsal', key: 'kurumsal' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_4px_20px_-4px_rgba(19,27,46,0.06)]">
      <div className="h-20 w-full max-w-7xl mx-auto px-margin flex items-center justify-between gap-space-md">
        <Link href="/" className="flex items-center gap-space-sm shrink-0">
          <div className="w-11 h-11 rounded-lg bg-surface-container-high flex items-center justify-center p-space-xs">
            <span className="material-symbols-outlined text-primary text-headline-sm">real_estate_agent</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface uppercase font-bold leading-tight">ÜÇÜZLER</span>
            <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Emlak &amp; Bina Yönetimi</span>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-space-md">
          {navLinks.map(link => (
            <Link
              key={link.key}
              className={`font-label-lg text-label-lg transition-colors py-space-xs px-space-sm font-semibold ${
                activeNav === link.key ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-space-sm shrink-0">
          <Link className="flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg px-space-md py-space-sm rounded-lg transition-all shadow-[0_8px_16px_-4px_rgba(220,38,38,0.25)]" href="/iletisim">
            <span className="material-symbols-outlined text-body-md">call</span>
            <span className="hidden sm:inline">İletişim</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
