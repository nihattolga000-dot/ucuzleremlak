const fs = require('fs');

const pageContent = fs.readFileSync('src/app/page.tsx', 'utf8');

const asideStartStr = '<aside className="w-full lg:w-80 shrink-0 bg-surface-container-lowest rounded-xl shadow-md p-space-lg flex flex-col gap-space-md">';
const startIdx = pageContent.indexOf(asideStartStr);

if (startIdx === -1) {
  console.log("Could not find aside start");
  process.exit(1);
}

// Find matching </aside>
let endIdx = -1;
let openCount = 0;
for (let i = startIdx; i < pageContent.length; i++) {
  if (pageContent.startsWith('<aside', i)) openCount++;
  if (pageContent.startsWith('</aside>', i)) {
    openCount--;
    if (openCount === 0) {
      endIdx = i + '</aside>'.length;
      break;
    }
  }
}

const asideHtml = pageContent.substring(startIdx, endIdx);

// Write to a new component file
const componentContent = `'use client';

import { useState } from 'react';

export default function FilterSidebar({ totalProperties }: { totalProperties: number }) {
  const [activeCurrency, setActiveCurrency] = useState('TL');
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  const [selectedAges, setSelectedAges] = useState<string[]>([]);

  const toggleRoom = (room: string) => {
    setSelectedRooms(prev => prev.includes(room) ? prev.filter(r => r !== room) : [...prev, room]);
  };

  const toggleAge = (age: string) => {
    setSelectedAges(prev => prev.includes(age) ? prev.filter(a => a !== age) : [...prev, age]);
  };

  const clearFilters = () => {
    setSelectedRooms([]);
    setSelectedAges([]);
  };

  const activeFilterCount = selectedRooms.length + selectedAges.length;

  return (
    <aside className="w-full lg:w-80 shrink-0 bg-surface-container-lowest rounded-xl shadow-md p-space-lg flex flex-col gap-space-md">
      <div className="flex items-center justify-between pb-space-sm">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-primary text-headline-sm">tune</span>
          <span className="font-headline-sm text-headline-sm font-bold text-on-surface">Filtreler</span>
          <span className={\`px-2 py-0.5 rounded-full font-label-sm text-label-sm font-bold \${activeFilterCount > 0 ? 'bg-primary-fixed text-primary' : 'hidden'}\`}>
            {activeFilterCount} Aktif
          </span>
        </div>
        <button onClick={clearFilters} className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors font-bold underline">Temizle</button>
      </div>

      <div className="flex items-center bg-surface-container-low p-1 rounded-lg">
        <button onClick={() => setActiveCurrency('TL')} className={\`flex-1 py-1 rounded font-label-sm text-label-sm font-bold shadow-sm \${activeCurrency === 'TL' ? 'bg-surface-container-lowest text-on-surface' : 'text-secondary hover:text-on-surface'}\`}>TL (₺)</button>
        <button onClick={() => setActiveCurrency('USD')} className={\`flex-1 py-1 rounded font-label-sm text-label-sm font-semibold \${activeCurrency === 'USD' ? 'bg-surface-container-lowest text-on-surface' : 'text-secondary hover:text-on-surface'}\`}>USD ($)</button>
        <button onClick={() => setActiveCurrency('EUR')} className={\`flex-1 py-1 rounded font-label-sm text-label-sm font-semibold \${activeCurrency === 'EUR' ? 'bg-surface-container-lowest text-on-surface' : 'text-secondary hover:text-on-surface'}\`}>EUR (€)</button>
      </div>

      <div className="flex flex-col gap-space-xs bg-surface-container-low/50 p-space-sm rounded-lg">
        <span className="font-label-md text-label-md font-bold text-on-surface flex items-center justify-between">
          Fiyat Skalası
          <span className="text-label-sm text-secondary font-normal">Limit Yok</span>
        </span>
        <div className="h-10 flex items-end gap-1 px-1 pt-2">
          <div className="flex-1 bg-surface-container-highest rounded-t h-2"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-3"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-6"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-10"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-8"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-5"></div>
          <div className="flex-1 bg-surface-container-highest rounded-t h-2"></div>
        </div>
        <div className="grid grid-cols-2 gap-space-xs">
          <div className="bg-surface-container-lowest rounded p-space-xs">
            <span className="text-[10px] uppercase font-bold text-secondary block">Min (₺)</span>
            <input className="w-full text-label-sm font-bold text-on-surface bg-transparent focus:outline-none" type="text" defaultValue=""/>
          </div>
          <div className="bg-surface-container-lowest rounded p-space-xs">
            <span className="text-[10px] uppercase font-bold text-secondary block">Max (₺)</span>
            <input className="w-full text-label-sm font-bold text-on-surface bg-transparent focus:outline-none" type="text" defaultValue=""/>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Brüt Metrekare (m²)</span>
        <div className="grid grid-cols-2 gap-space-xs">
          <input className="bg-surface-container-low px-space-sm py-1.5 rounded font-label-md text-label-md text-on-surface focus:outline-none" placeholder="Min (180)" type="number" defaultValue=""/>
          <input className="bg-surface-container-low px-space-sm py-1.5 rounded font-label-md text-label-md text-on-surface focus:outline-none" placeholder="Max (750)" type="number" defaultValue=""/>
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Oda Sayısı</span>
        <div className="grid grid-cols-3 gap-1">
          {['1+1', '2+1', '3+1', '4+1', '5+1', '6+2 & Üstü'].map(room => (
            <button 
              key={room}
              onClick={() => toggleRoom(room)}
              className={\`py-1 text-center font-label-sm text-label-sm font-medium rounded \${selectedRooms.includes(room) ? 'bg-inverse-surface text-surface shadow-sm font-bold' : 'bg-surface-container-low text-secondary hover:bg-surface-container'}\`}
            >
              {room} {selectedRooms.includes(room) && '✓'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <span className="font-label-md text-label-md font-bold text-on-surface">Bina Yaşı & Kat Konumu</span>
        <div className="flex flex-wrap gap-1">
          {['Sıfır Bina (0)', '1-5 Yaş', 'Penthouse', 'Müstakil'].map(age => (
            <span 
              key={age}
              onClick={() => toggleAge(age)}
              className={\`px-space-sm py-1 rounded font-label-sm text-label-sm cursor-pointer transition-colors \${selectedAges.includes(age) ? 'bg-tertiary-fixed text-on-tertiary-fixed font-bold' : 'bg-surface-container-low text-on-surface hover:bg-surface-container'}\`}
            >
              {age}
            </span>
          ))}
        </div>
      </div>

      {/* Rest of the filters are mostly standard checkboxes which are natively selectable */}
      ${asideHtml.substring(asideHtml.indexOf('<div className="flex flex-col gap-space-xs">\n<span className="font-label-md text-label-md font-bold text-on-surface">Isıtma Tipi</span>'), asideHtml.indexOf('</aside>'))}
    </aside>
  );
}
`;

fs.writeFileSync('src/components/FilterSidebar.tsx', componentContent);

// Now replace it in page.tsx
let newPageContent = pageContent.substring(0, startIdx) + '<FilterSidebar totalProperties={properties.length} />' + pageContent.substring(endIdx);
newPageContent = newPageContent.replace(
  "import LocationSelect from '@/components/LocationSelect';",
  "import LocationSelect from '@/components/LocationSelect';\nimport FilterSidebar from '@/components/FilterSidebar';"
);

fs.writeFileSync('src/app/page.tsx', newPageContent);
console.log('Done extraction');
