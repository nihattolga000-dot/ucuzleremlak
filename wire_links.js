const fs = require('fs');

function wireLinks(file, rules) {
  let content = fs.readFileSync(file, 'utf8');
  
  // Basic replacement: <a> -> <Link>
  content = content.replace(/<a\b/g, '<Link').replace(/<\/a>/g, '</Link>');
  
  // Make sure we have the import
  if (!content.includes("import Link from 'next/link'")) {
    content = content.replace("import React from 'react';", "import React from 'react';\nimport Link from 'next/link';");
  }

  // Apply custom rules for hrefs
  rules.forEach(rule => {
    content = content.replace(rule.pattern, rule.replacement);
  });

  // Fallback for any remaining href="#"
  content = content.replace(/href="#"/g, 'href="/"');

  fs.writeFileSync(file, content);
  console.log(`Wired links for ${file}`);
}

// For home page: The "İncele" button is typically used for property details
wireLinks('src/app/page.tsx', [
  { pattern: /href="#"(?=[^>]*>[\s\S]*?İncele)/gi, replacement: 'href="/properties/1"' }
]);

// For details page: "3D" or "Sanal Tur" or "Tour" link
wireLinks('src/app/properties/[id]/page.tsx', [
  { pattern: /href="#"(?=[^>]*>[\s\S]*?(3D|Sanal|Sanal Tur|Kat Planı))/gi, replacement: 'href="/properties/1/tour"' },
  { pattern: /href="#"(?=[^>]*>[\s\S]*?(Geri|Ana Sayfa))/gi, replacement: 'href="/"' }
]);

// For tour page: "Geri" or similar
wireLinks('src/app/properties/[id]/tour/page.tsx', [
  { pattern: /href="#"(?=[^>]*>[\s\S]*?(Geri|İlan|Detay))/gi, replacement: 'href="/properties/1"' }
]);
