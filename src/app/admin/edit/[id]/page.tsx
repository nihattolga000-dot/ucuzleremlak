import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import PropertyForm from '@/components/admin/PropertyForm';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'İlanı Düzenle | Üçüzler Emlak Admin',
};

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });

  if (!property) {
    notFound();
  }

  return <PropertyForm mode="edit" propertyId={id} initialData={property} />;
}

