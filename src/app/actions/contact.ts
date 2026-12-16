'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function markContactAsRead(id: string) {
  await prisma.contactRequest.update({
    where: { id },
    data: { isRead: true },
  });
  revalidatePath('/admin/talepler');
  revalidatePath('/admin');
}

export async function deleteContactRequest(id: string) {
  await prisma.contactRequest.delete({
    where: { id },
  });
  revalidatePath('/admin/talepler');
  revalidatePath('/admin');
}
