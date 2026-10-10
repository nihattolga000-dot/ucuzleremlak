const fs = require('fs');

const files = [
  'src/app/page.tsx',
  'src/app/properties/[id]/page.tsx',
  'src/app/properties/[id]/tour/page.tsx'
];

files.forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  
  // check for unclosed or nested links
  const aMatches = c.match(/<a[\s>]/g);
  if(aMatches) console.log(f, "Has raw <a> tags:", aMatches.length);
  
  // checking for class= instead of className=
  const classMatches = c.match(/class=/g);
  if(classMatches) console.log(f, "Has class= tags:", classMatches.length);
  
  // div inside p
  const divInP = c.match(/<p[^>]*>[\s\S]*?<div/g);
  if(divInP) console.log(f, "Might have div inside p");
  
  // tabindex
  const tabindex = c.match(/tabindex=/g);
  if(tabindex) console.log(f, "tabindex");
});
