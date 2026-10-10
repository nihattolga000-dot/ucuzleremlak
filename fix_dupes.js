const fs = require('fs');
const files = [
  'src/app/page.tsx',
  'src/app/properties/[id]/page.tsx',
  'src/app/properties/[id]/tour/page.tsx'
];

files.forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  c = c.replace(/defaultValue="" defaultValue="([^"]*)"/g, 'defaultValue="$1"');
  fs.writeFileSync(f, c);
});
