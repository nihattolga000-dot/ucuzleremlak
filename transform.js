const fs = require('fs');
const html = fs.readFileSync('src/home_screen.html', 'utf8');

// Extract body content
const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
if (!bodyMatch) {
  console.log("No body found");
  process.exit(1);
}

let content = bodyMatch[1];

// Remove script tags
content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

// Convert class to className
content = content.replace(/class=/g, 'className=');

// Convert for to htmlFor
content = content.replace(/for=/g, 'htmlFor=');

// Self close input tags
content = content.replace(/(<input[^>]+?)(?<!\/)>/g, '$1 />');
// Self close img tags
content = content.replace(/(<img[^>]+?)(?<!\/)>/g, '$1 />');
// Self close hr tags
content = content.replace(/(<hr[^>]*?)(?<!\/)>/g, '$1 />');

// Convert inline styles to objects (rudimentary)
content = content.replace(/style="([^"]*)"/g, (match, styles) => {
  const styleObj = {};
  styles.split(';').forEach(s => {
    if (!s.trim()) return;
    const [key, value] = s.split(':');
    if (!key || !value) return;
    
    // Camel case key
    const camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    styleObj[camelKey] = value.trim();
  });
  return `style={${JSON.stringify(styleObj)}}`;
});

const reactComponent = `import React from 'react';

export default function Home() {
  return (
    <>
      ${content}
    </>
  );
}
`;

fs.writeFileSync('src/app/page.tsx', reactComponent);
console.log('Successfully transformed HTML to React and wrote to src/app/page.tsx');
