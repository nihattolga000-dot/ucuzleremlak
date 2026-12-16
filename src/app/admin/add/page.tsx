import PropertyForm from '@/components/admin/PropertyForm';

export const metadata = {
  title: 'Yeni İlan Ekle | Üçüzler Emlak Admin',
};

export default function AddPropertyPage() {
  return <PropertyForm mode="create" />;
}
