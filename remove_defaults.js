const fs = require('fs');
let c = fs.readFileSync('src/app/page.tsx', 'utf8');
c = c.replace(/defaultValue="[^"]*"/g, 'defaultValue=""');
c = c.replace(/ defaultChecked /g, ' ');
c = c.replace(/defaultChecked/g, '');
fs.writeFileSync('src/app/page.tsx', c);
