import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import AdminPropertyTable from '@/components/admin/AdminPropertyTable';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [properties, unreadCount] = await Promise.all([
    prisma.property.findMany({
      orderBy: { createdAt: 'desc' },
      include: { images: true },
    }),
    prisma.contactRequest
      ? prisma.contactRequest.count({ where: { isRead: false } }).catch(() => 0)
      : Promise.resolve(0),
  ]);

  const totalCount = properties.length;
  const satilikCount = properties.filter((p) => p.status === 'Satılık').length;
  const kiralikCount = properties.filter((p) => p.status === 'Kiralık').length;

  return (
    <div className="max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">İlan Yönetimi</h1>
          <p className="text-zinc-500 text-sm mt-1">
            Sistemde kayıtlı tüm emlak ilanlarını buradan arayın, filtreleyin ve yönetin.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/talepler"
            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors border border-white/10"
          >
            <span className="material-symbols-outlined text-[18px]">inbox</span>
            Gelen Talepler
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-rose-600 text-white">
                {unreadCount}
              </span>
            )}
          </Link>
          <Link
            href="/admin/add"
            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-lg shadow-rose-600/20"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Yeni İlan Ekle
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Toplam İlan', value: totalCount, icon: 'home_work', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
          { label: 'Satılık', value: satilikCount, icon: 'sell', color: 'bg-rose-500/10 text-rose-400 border-rose-500/20' },
          { label: 'Kiralık', value: kiralikCount, icon: 'key', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
        ].map((stat) => (
          <div key={stat.label} className="bg-zinc-900 border border-white/10 rounded-xl p-5 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${stat.color}`}>
              <span className="material-symbols-outlined text-[20px]">{stat.icon}</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-zinc-500">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <AdminPropertyTable initialProperties={properties} />
    </div>
  );
}
