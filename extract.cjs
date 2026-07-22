const fs = require('fs');

function extractText(html) {
  // Remove script and style tags with their content
  let text = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  
  // Replace block-level closing tags with newlines
  text = text.replace(/<\/(p|div|h[1-6]|li|tr|section|article|header|footer|nav)>/gi, '\n');
  text = text.replace(/<br\s*\/?>/gi, '\n');
  
  // Remove remaining HTML tags
  text = text.replace(/<[^>]+>/g, '');
  
  // Decode HTML entities
  text = text.replace(/&/g, '&');
  text = text.replace(/</g, '<');
  text = text.replace(/>/g, '>');
  text = text.replace(/"/g, '"');
  text = text.replace(/&#039;/g, "'");
  text = text.replace(/&nbsp;/g, ' ');
  text = text.replace(/&#(\d+);/g, (m, c) => String.fromCharCode(c));
  
  // Split into lines, trim, remove empty
  const lines = text.split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 3);
  
  return lines;
}

// Find images
function extractImages(html) {
  const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  const images = [];
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    const src = match[1];
    if (!src.includes('data:image') && !src.includes('svg+xml')) {
      images.push(src);
    }
  }
  return [...new Set(images)];
}

const files = [
  { file: 'output_installation.html', name: 'Installation', output: 'installation_content.txt' },
  { file: 'output_repairs.html', name: 'Repairs', output: 'repairs_content.txt' },
  { file: 'output_spring.html', name: 'Spring', output: 'spring_content.txt' },
  { file: 'output_opener.html', name: 'Opener', output: 'opener_content.txt' },
  { file: 'output_emergency.html', name: 'Emergency', output: 'emergency_content.txt' }
];

files.forEach(f => {
  console.log('\n' + '='.repeat(60));
  console.log(`=== ${f.name} PAGE ===`);
  console.log('='.repeat(60));
  
  const html = fs.readFileSync(f.file, 'utf8');
  const lines = extractText(html);
  const images = extractImages(html);
  
  // Skip lines that are clearly navigation/sidebar/scripts
  const skipPatterns = [
    /^Navigation$/i, /^Our Services$/i, /^Contact Info$/i, /^Call us Now/i,
    /^All Services$/i, /^Quick Links$/i, /^Follow Us$/i, /function\s*\(/,
    /^var\s+/, /^const\s+/, /^let\s+/, /^window\./, /^document\./,
    /^{/, /^}/, /^\(/, /^\)/, /^;/, /^\/\//, /^\/\*/, /^\*/, /^#/,
    /^@/, /^---/, /^\+\+\+/, /^diff/, /^index/, /elementor/i,
    /^jQuery/, /^\\/, /^['"]use strict/, /^__/
  ];
  
  const cleanLines = lines.filter(line => {
    for (const pattern of skipPatterns) {
      if (pattern.test(line)) return false;
    }
    return true;
  });
  
  // Show the content
  console.log(cleanLines.slice(0, 80).join('\n'));
  
  console.log('\n--- IMAGES ---');
  images.forEach(img => console.log(img));
  
  // Write to file
  fs.writeFileSync(f.output, '=== MAIN CONTENT ===\n');
  fs.writeFileSync(f.output, cleanLines.join('\n'), 'utf8');
  fs.writeFileSync(f.output, '\n\n=== IMAGES ===\n', 'utf8');
  images.forEach(img => {
    fs.appendFileSync(f.output, img + '\n', 'utf8');
  });
});
