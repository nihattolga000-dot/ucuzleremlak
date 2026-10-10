const fs = require('fs');

const files = [
  'src/app/page.tsx',
  'src/app/properties/[id]/page.tsx',
  'src/app/properties/[id]/tour/page.tsx'
];

let foundIssues = false;

files.forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  const issues = c.match(/( class=| for=| tabindex=| fill-rule=| clip-rule=| stroke-width=| stroke-linecap=| stroke-linejoin=| xmlns:xlink=| xml:space=| style="[^"]*")/g);
  
  if (issues) {
    console.log(`Found issues in ${f}:`, issues);
    foundIssues = true;
  }
});

if (!foundIssues) {
  console.log("No common JSX attribute issues found.");
}
