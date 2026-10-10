const fs = require('fs');
const files = [
  'src/app/page.tsx',
  'src/app/properties/[id]/page.tsx',
  'src/app/properties/[id]/tour/page.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/onClick="[^"]*"/g, '');
  content = content.replace(/onChange="[^"]*"/g, '');
  fs.writeFileSync(file, content);
  console.log(`Removed onClick/onChange in ${file}`);
});
