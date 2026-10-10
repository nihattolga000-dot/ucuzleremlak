const fs = require('fs');
const files = [
  'src/app/page.tsx',
  'src/app/properties/[id]/page.tsx',
  'src/app/properties/[id]/tour/page.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/onclick=/g, 'onClick=');
  content = content.replace(/onchange=/g, 'onChange=');
  content = content.replace(/viewbox=/g, 'viewBox=');
  content = content.replace(/fill-rule=/g, 'fillRule=');
  content = content.replace(/clip-rule=/g, 'clipRule=');
  content = content.replace(/stroke-width=/g, 'strokeWidth=');
  content = content.replace(/stroke-linecap=/g, 'strokeLinecap=');
  content = content.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
  content = content.replace(/crossorigin/g, 'crossOrigin');
  content = content.replace(/tabindex/g, 'tabIndex');
  
  // also fix checked="" and selected=""
  content = content.replace(/checked=""/g, 'defaultChecked');
  content = content.replace(/selected=""/g, 'defaultValue=""');
  
  fs.writeFileSync(file, content);
  console.log(`Fixed JSX in ${file}`);
});
