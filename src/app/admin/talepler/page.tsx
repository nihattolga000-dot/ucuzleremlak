import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { markContactAsRead, deleteContactRequest } from '@/app/actions/contact';

export const dynamic = 'force-dynamic';

export default async function AdminContactRequestsPage() {
  const requests = prisma.contactRequest
    ? await prisma.contactRequest.findMany({
        orderBy: { createdAt: 'desc' },
      }).catch(() => [])
    : [];

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 hover:border-white/20 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Gelen Mesajlar & Talepler</h1>
            <p className="text-zinc-500 text-sm mt-0.5">
              İletişim ve randevu formlarından gelen müşteri talepleri
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold text-zinc-400 bg-zinc-900 border border-white/10 px-3 py-1.5 rounded-lg">
          Toplam {requests.length} talep
        </span>
      </div>

      {requests.length === 0 ? (
        <div className="bg-zinc-900 border border-white/10 rounded-xl p-16 text-center">
          <span className="material-symbols-outlined text-zinc-600 text-[48px] mb-3">inbox</span>
          <p className="text-zinc-300 font-medium">Henüz gelen bir talep yok</p>
          <p className="text-zinc-500 text-xs mt-1">Müşteriler iletişim veya randevu formu doldurduğunda burada görünecektir.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className={`bg-zinc-900 border rounded-xl p-5 transition-colors ${
                req.isRead ? 'border-white/10' : 'border-rose-500/40 bg-rose-500/[0.03]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                      req.isRead
                        ? 'bg-zinc-800 text-zinc-400 border-zinc-700'
                        : 'bg-rose-600 text-white border-rose-500'
                    }`}
                  >
                    {req.isRead ? 'Okundu' : 'Yeni'}
                  </span>
                  <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                    {req.type}
                  </span>
                  <span className="font-bold text-white text-sm">{req.name}</span>
                  <a
                    href={`tel:${req.phone}`}
                    className="text-xs text-emerald-400 hover:underline font-mono"
                  >
                    {req.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500">
                    {new Date(req.createdAt).toLocaleString('tr-TR')}
                  </span>
                  {!req.isRead && (
                    <form
                      action={async () => {
                        'use server';
                        await markContactAsRead(req.id);
                      }}
                    >
                      <button
                        type="submit"
                        className="px-2.5 py-1 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Okundu İşaretle
                      </button>
                    </form>
                  )}
                  <form
                    action={async () => {
                      'use server';
                      await deleteContactRequest(req.id);
                    }}
                  >
                    <button
                      type="submit"
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600/20 text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Sil"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </form>
                </div>
              </div>

              {req.propertyTitle && (
                <div className="mb-2 text-xs text-zinc-400">
                  İlgili İlan:{' '}
                  <Link
                    href={`/properties/${req.propertyId}`}
                    target="_blank"
                    className="text-rose-400 hover:underline font-semibold"
                  >
                    {req.propertyTitle}
                  </Link>
                </div>
              )}

              {req.message && (
                <p className="text-sm text-zinc-300 bg-zinc-950/60 border border-white/5 rounded-lg p-3">
                  {req.message}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
