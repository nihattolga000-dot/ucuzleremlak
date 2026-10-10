import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import DeleteButton from './DeleteButton';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const properties = await prisma.property.findMany({
    orderBy: { createdAt: 'desc' },
    include: { images: true },
  });

  const totalCount = properties.length;
  const satilikCount = properties.filter(p => p.status === 'Satılık').length;
  const kiralikCount = properties.filter(p => p.status === 'Kiralık').length;

  return (
    <div className="max-w-6xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">İlan Yönetimi</h1>
          <p className="text-zinc-500 text-sm mt-1">Sistemde kayıtlı tüm emlak ilanlarını buradan yönetin.</p>
        </div>
        <Link
          href="/admin/add"
          className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-lg shadow-rose-600/20"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Yeni İlan Ekle
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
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

      {/* Table */}
      <div className="bg-zinc-900 border border-white/10 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Tüm İlanlar</h2>
          <span className="text-xs text-zinc-500">{totalCount} ilan</span>
        </div>

        {properties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-zinc-600 text-[32px]">home_work</span>
            </div>
            <p className="text-zinc-400 font-medium">Henüz hiç ilan eklenmemiş</p>
            <p className="text-zinc-600 text-sm mt-1">Yeni bir ilan eklemek için yukarıdaki butonu kullanın.</p>
            <Link
              href="/admin/add"
              className="mt-6 flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              İlk İlanı Ekle
            </Link>
          </div>
        ) : (
          <table className="w-full text-left text-sm text-zinc-300">
            <thead className="bg-zinc-800/50 text-xs uppercase text-zinc-500 border-b border-white/10">
              <tr>
                <th className="px-6 py-3 font-medium">Görsel</th>
                <th className="px-6 py-3 font-medium">İlan</th>
                <th className="px-6 py-3 font-medium">Fiyat</th>
                <th className="px-6 py-3 font-medium">Durum</th>
                <th className="px-6 py-3 font-medium">Tarih</th>
                <th className="px-6 py-3 font-medium text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {properties.map((property) => (
                <tr key={property.id} className="hover:bg-white/[0.03] transition-colors">
                  {/* Cover */}
                  <td className="px-6 py-4">
                    {property.coverImage ? (
                      <img
                        src={property.coverImage}
                        alt={property.title}
                        className="w-16 h-12 object-cover rounded-lg border border-white/10"
                      />
                    ) : (
                      <div className="w-16 h-12 bg-zinc-800 rounded-lg border border-white/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-zinc-600 text-[20px]">image</span>
                      </div>
                    )}
                  </td>

                  {/* Title */}
                  <td className="px-6 py-4 max-w-xs">
                    <div className="font-medium text-white truncate" title={property.title}>
                      {property.title}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">location_on</span>
                      {property.location}
                    </div>
                    <div className="text-xs text-zinc-600 mt-0.5">#{property.propertyNo}</div>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4 font-semibold text-white whitespace-nowrap">
                    {property.price.toLocaleString('tr-TR')}
                    <span className="text-xs text-zinc-500 ml-1">{property.currency}</span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border ${
                        property.status === 'Satılık'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {property.status}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 text-zinc-500 text-xs whitespace-nowrap">
                    {new Date(property.createdAt).toLocaleDateString('tr-TR', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/properties/${property.id}`}
                        target="_blank"
                        className="p-2 hover:bg-white/10 rounded-lg text-zinc-500 hover:text-white transition-colors"
                        title="Görüntüle"
                      >
                        <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                      </Link>
                      <DeleteButton id={property.id} title={property.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
