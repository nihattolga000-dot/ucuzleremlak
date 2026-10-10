const fs = require('fs');

let c = fs.readFileSync('src/app/page.tsx', 'utf8');

c = c.replace(
  "import Link from 'next/link';",
  "import Link from 'next/link';\nimport LocationSelect from '@/components/LocationSelect';"
);

const startStr = `<div className="lg:col-span-3 bg-surface-container-low rounded-lg p-space-sm hover:bg-surface-container transition-colors">
<label className="block font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider mb-1 flex items-center justify-between">
<span>Lokasyon</span>
<span className="text-primary font-normal text-body-sm">Kayseri</span>
</label>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-headline-sm">pin_drop</span>
<div className="flex-1 min-w-0">
<input className="w-full bg-transparent text-on-surface font-label-lg text-label-lg font-bold focus:outline-none truncate" placeholder="İl, ilçe veya mahalle..." type="text" defaultValue=""/>
</div>
<span className="material-symbols-outlined text-secondary text-label-md">arrow_drop_down</span>
</div>
</div>`;

c = c.replace(startStr, "<LocationSelect />");

fs.writeFileSync('src/app/page.tsx', c);
