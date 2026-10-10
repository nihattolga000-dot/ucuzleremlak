'use client';

import { deleteProperty } from '@/app/actions/property';

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  async function handleDelete() {
    if (!confirm(`"${title}" ilanını silmek istediğinizden emin misiniz?`)) return;
    await deleteProperty(id);
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="p-2 hover:bg-rose-500/10 rounded-lg text-zinc-500 hover:text-rose-400 transition-colors"
      title="Sil"
    >
      <span className="material-symbols-outlined text-[18px]">delete</span>
    </button>
  );
}
