const fs = require('fs');
const files = [
  'src/app/page.tsx',
  'src/app/properties/[id]/page.tsx',
  'src/app/properties/[id]/tour/page.tsx'
];

files.forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  c = c.replace(/stroke-dasharray=/g, 'strokeDasharray=');
  c = c.replace(/font-family=/g, 'fontFamily=');
  c = c.replace(/font-size=/g, 'fontSize=');
  c = c.replace(/font-weight=/g, 'fontWeight=');
  c = c.replace(/ value="/g, ' defaultValue="');
  fs.writeFileSync(f, c);
});
console.log("Fixed remaining JSX errors");
