const fs = require('fs');

let c = fs.readFileSync('src/app/properties/[id]/page.tsx', 'utf8');

// 1. Generate Metadata + import prisma
c = c.replace(
  "export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {\n  return {\n    title: 'İlan Detayı | Üçüzler Emlak',\n    description: 'Üçüzler Emlak güvencesiyle satılık / kiralık lüks gayrimenkul detayları.',\n  }\n}",
  `import { prisma } from '@/lib/prisma';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const property = await prisma.property.findUnique({ where: { id: resolvedParams.id } });
  return {
    title: property ? \`\${property.title} | Üçüzler Emlak\` : 'İlan Detayı | Üçüzler Emlak',
    description: property ? property.description.substring(0, 150) : 'Üçüzler Emlak güvencesiyle satılık / kiralık lüks gayrimenkul detayları.',
  }
}`
);

// 2. Component signature + fetch data
c = c.replace(
  "export default function Page() {\n  return (",
  `export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const property = await prisma.property.findUnique({ where: { id: resolvedParams.id }, include: { images: true } });
  if (!property) return <div className="min-h-screen flex items-center justify-center text-white text-xl">İlan bulunamadı.</div>;
  
  return (`
);

// 3. Title
c = c.replace(
  "Tarabya Korusu ve Boğaz Manzaralı Özel Bahçeli Akıllı Tripleks Malikane",
  "{property.title}"
);

// 4. Location
c = c.replace(
  "Tarabya Mahallesi, Koru Yolu Mevkii, Sarıyer, İstanbul — Seçkin Butik Site İçi Bağımsız Parsel",
  "{property.location}"
);

// 5. Price
c = c.replace(
  '<span className="font-display-hero text-headline-xl text-primary font-extrabold tracking-tight">48.500.000</span>',
  '<span className="font-display-hero text-headline-xl text-primary font-extrabold tracking-tight">{property.price.toLocaleString("tr-TR")}</span>'
);

// 6. Cover Image
c = c.replace(
  'src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7CaDS7HZmwyKjwmM8FVOsv-z1FhfQAa9zeo40ObPL4z8R2AUBU_4GoFtSi_1eXUgWEOqciAVOarzpPuYLIn07Fjq2DyNm_cQe8_Qf1ZqjaN_PSpNUsRlscEdNkzWmn_j13ahWNyKNs3V59nLNzCC92FDdWquPz4uoCukckm7tIElmTeSP7QW-tLEJzVZ8jQ9JwlbiUGRjh6Z-Ldk3-nvAxUEWDFKctnycQX-4-x5LkfCBehcaam6n2g"',
  'src={property.coverImage}'
);

// 7. Grid Images
c = c.replace(
  'src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFmc0EKs2z9cL7Tz7W_C--b45DmsxQodU0e0VQKY_vR4l2A8HR6d3qYTfYTvLa7T6Fu_yJN-YRMelW-sr5D8IOXs1U6zOWqvGYGpSUjkC-GReKCbs-xKKEHHD-Rr8m32BekP4ApNBHwmTvndbEGerxfdoxIpjdzqZkou63SAS57qDxA0NgWUgcs3nGUimShBfdQpP_wPkIDYdztxcgjuUd7Ck0P1JzNbMpPSYyWmu4DftRqd1KI-PgPw"',
  'src={property.images[0]?.url || property.coverImage}'
);
c = c.replace(
  'src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNbUhdnYn2p070wOW8OSP0JnDWYfvnPrdecosPh4-Rtnm621pmWiyV7h_ODRzF5w1JIUIs47ZGaWZZrKoBnVRpdAKrXi8K9tgXKFEAyqbo4bmdGbRaf3-gv7Yq8tYSrvfKoA5xyRWhX0GHftGJtWPjSJRoUUBCPR5-J-9XsJfQjmYq_rNp3ZryGgFCl43oXTE8ufiFxtsUwRvOAhVq7l74yRJESJmvBMxIzDErzH6G7p0IWFDVoZUDSg"',
  'src={property.images[1]?.url || property.coverImage}'
);
c = c.replace(
  'src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX19A83DsTE8AjZr18IQrE_TYGJa3vAEJiSgm5-asNOQONPKWOnk5XgxyCqOyuJPAMdgQ2JZ2vH9wd47TZ3TA-DoZTs37WQhUIhz8oqxsUqAgwhoaur18C-o2n3MKMBsooDnBBWyJHXyOMuA6FZw07zytzaCJ1_chAkbJjAIijud-KYFtoBiwhr0Q4G6h3Agb75rv0LvK0AuxQ_0P_VKMdJVZ1HAUGxVzZwiAjFplHIN5YY5h4YWBHZg"',
  'src={property.images[2]?.url || property.coverImage}'
);
c = c.replace(
  'src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRtWQDI3_8CWMKDsOSeuSU-bSBak0ua1MEsZnn56TfN2IV4lUzvA0KiImkGGBxuBvgsbwViNGBgnFNCDjZuPuXEqmRKt_bHJHVnzLD1MwOlvE5uEgze-kRPLDptTQtXpdbgFhzjiis_gs6SfP_BCQY97Er_qGVXwM2zaEbWtsuVmxRwxnOzpY_zt03z2vHBNOdOs32D1GOW1G9na1iT2oFGg2KPiNKaKWeKwLyBPx0Rvoqz0fcyU5S3A"',
  'src={property.images[3]?.url || property.coverImage}'
);

// 8. Properties like m2, rooms
c = c.replace(
  '<span className="font-headline-md text-headline-md text-on-surface font-extrabold block">450 <span className="text-body-md font-medium text-secondary">/ 390 m²</span></span>',
  '<span className="font-headline-md text-headline-md text-on-surface font-extrabold block">{property.area} <span className="text-body-md font-medium text-secondary">/ {Math.round(property.area * 0.85)} m²</span></span>'
);

c = c.replace(
  '<span className="font-headline-md text-headline-md text-on-surface font-extrabold block">5 + 2 <span className="text-body-md font-medium text-secondary">Tripleks</span></span>',
  '<span className="font-headline-md text-headline-md text-on-surface font-extrabold block">{property.bedrooms} + {property.bathrooms} <span className="text-body-md font-medium text-secondary">{property.type}</span></span>'
);

c = c.replace(
  '<span className="font-headline-md text-headline-md text-on-surface font-extrabold block">4 Banyo</span>',
  '<span className="font-headline-md text-headline-md text-on-surface font-extrabold block">{property.bathrooms} Banyo</span>'
);

// 9. Description (find the long static paragraph and replace it with {property.description})
const descStart = '<p className="font-body-lg text-body-lg text-secondary leading-relaxed">';
const descEnd = '</p>';
const descStartIdx = c.indexOf(descStart);
if (descStartIdx !== -1) {
  const descEndIdx = c.indexOf(descEnd, descStartIdx);
  if (descEndIdx !== -1) {
    const originalDesc = c.substring(descStartIdx, descEndIdx + descEnd.length);
    c = c.replace(originalDesc, '<p className="font-body-lg text-body-lg text-secondary leading-relaxed whitespace-pre-line">{property.description}</p>');
  }
}

fs.writeFileSync('src/app/properties/[id]/page.tsx', c);
console.log('Successfully made property details dynamic.');
