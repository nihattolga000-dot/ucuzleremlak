const fs = require('fs');

let c = fs.readFileSync('src/app/page.tsx', 'utf8');

const start = c.indexOf('<article');
const end = c.lastIndexOf('</article>') + '</article>'.length;

const replacement = `{properties.length === 0 ? (
  <div className="col-span-full py-12 text-center text-secondary">
    Henüz ilan bulunmamaktadır.
  </div>
) : properties.map(property => (
  <article key={property.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
    <div className="relative w-full h-64 overflow-hidden">
      <Image src={property.coverImage} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
      <div className="absolute top-space-sm left-space-sm flex flex-col gap-1 items-start">
        {property.isExclusive && <span className="px-2.5 py-1 rounded bg-primary-container text-on-primary font-label-sm text-label-sm font-bold uppercase shadow-sm">Tek Yetkili</span>}
        {property.hasVerifiedTitle && <span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold flex items-center gap-1 shadow-sm"><span className="material-symbols-outlined text-label-sm">verified</span> Doğrulanmış Tapu</span>}
      </div>
      <div className="absolute bottom-space-sm left-space-sm right-space-sm flex items-end justify-between text-surface-bright">
        <div>
          <div className="font-headline-lg text-headline-lg font-extrabold tracking-tight drop-shadow-md">{property.price.toLocaleString('tr-TR')} {property.currency}</div>
        </div>
      </div>
    </div>

    <div className="p-space-md flex-1 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-1 text-primary font-label-md text-label-md font-bold mb-1">
          <span className="material-symbols-outlined text-label-md">location_on</span>
          <span>{property.location}</span>
        </div>
        <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface leading-snug line-clamp-2 mb-space-sm group-hover:text-primary transition-colors">{property.title}</h3>

        <div className="grid grid-cols-3 gap-space-xs py-space-xs bg-surface-container-low rounded-lg mb-space-md text-center">
          <div>
            <span className="text-[11px] uppercase text-secondary font-bold block">Oda</span>
            <span className="font-label-md text-label-md font-bold text-on-surface">{property.bedrooms}</span>
          </div>
          <div>
            <span className="text-[11px] uppercase text-secondary font-bold block">Banyo</span>
            <span className="font-label-md text-label-md font-bold text-on-surface">{property.bathrooms}</span>
          </div>
          <div>
            <span className="text-[11px] uppercase text-secondary font-bold block">Brüt m²</span>
            <span className="font-label-md text-label-md font-bold text-on-surface">{property.area} m²</span>
          </div>
        </div>
      </div>

      <div className="pt-space-sm flex items-center justify-between gap-space-sm">
        <Link href={\`/properties/\${property.id}\`} className="w-full text-center px-space-md py-2 rounded-lg bg-inverse-surface hover:bg-on-surface text-surface font-label-sm text-label-sm font-bold transition-all shadow-sm">
          İncele
        </Link>
      </div>
    </div>
  </article>
))}`;

c = c.substring(0, start) + replacement + c.substring(end);
c = c.replace('export default function Page() {', 
`import { prisma } from '@/lib/prisma';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const properties = await prisma.property.findMany({ orderBy: { createdAt: 'desc' } });`);

fs.writeFileSync('src/app/page.tsx', c);
