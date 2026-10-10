'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin', label: 'Tüm İlanlar', icon: 'format_list_bulleted', exact: true },
    { href: '/admin/add', label: 'Yeni İlan Ekle', icon: 'add_circle', exact: false },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-zinc-900 border-r border-white/10 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-rose-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[20px]">real_estate_agent</span>
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-wider text-white uppercase">Üçüzler</h2>
              <p className="text-[10px] text-zinc-500 tracking-widest uppercase">Yönetim Paneli</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 flex flex-col gap-1">
          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-3 mb-2">İlan Yönetimi</p>
          {navItems.map((item) => {
            const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-rose-600/15 text-rose-400 border border-rose-500/20'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-500 hover:text-white hover:bg-white/5 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            Siteye Dön
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top bar */}
        <div className="h-14 bg-zinc-900/50 border-b border-white/10 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <span className="material-symbols-outlined text-[16px]">dashboard</span>
            <span>Admin Panel</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-rose-600/20 border border-rose-500/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-rose-400 text-[14px]">person</span>
            </div>
            <span className="text-sm text-zinc-400">Admin</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 bg-zinc-950 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
