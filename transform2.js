const fs = require('fs');

function transform(inputFile, outputFile) {
  const html = fs.readFileSync(inputFile, 'utf8');

  // Extract body content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (!bodyMatch) {
    console.log("No body found in " + inputFile);
    process.exit(1);
  }

  let content = bodyMatch[1];

  // Remove script tags
  content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  // Remove HTML comments
  content = content.replace(/<!--[\s\S]*?-->/g, '');

  // Convert class to className
  content = content.replace(/class=/g, 'className=');
  
  // Convert for to htmlFor
  content = content.replace(/for=/g, 'htmlFor=');

  // Self close tags
  content = content.replace(/(<(input|img|hr|br)[^>]*?)(?<!\/)>/g, '$1 />');
  
  // Fix boolean attributes
  content = content.replace(/checked=""/g, 'defaultChecked'); 
  content = content.replace(/selected=""/g, 'defaultValue=""'); 

  // Convert inline styles
  content = content.replace(/style="([^"]*)"/g, (match, styles) => {
    const styleObj = {};
    styles.split(';').forEach(s => {
      if (!s.trim()) return;
      const parts = s.split(':');
      if (parts.length < 2) return;
      const key = parts[0];
      const value = parts.slice(1).join(':');
      
      const camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      styleObj[camelKey] = value.trim();
    });
    return `style={${JSON.stringify(styleObj)}}`;
  });

  const reactComponent = `import React from 'react';
import Link from 'next/link';

export default function Page() {
  return (
    <>
      ${content}
    </>
  );
}
`;

  fs.writeFileSync(outputFile, reactComponent);
  console.log(`Transformed ${inputFile} to ${outputFile}`);
}

const args = process.argv.slice(2);
if (args.length !== 2) {
  console.log("Usage: node transform2.js <input> <output>");
  process.exit(1);
}

transform(args[0], args[1]);
