const fs = require('fs');

const html = fs.readFileSync('output_installation.html', 'utf8');

// Find the main content area - look for elementor or page content
const patterns = [
  /<div[^>]*class="[^"]*entry-content[^"]*"[^>]*>/i,
  /<div[^>]*class="[^"]*elementor[^"]*"[^>]*>/i,
  /<div[^>]*class="[^"]*page-content[^"]*"[^">]*>/i,
  /<main[^>]*>/i,
  /<article[^>]*>/i,
];

patterns.forEach(p => {
  const m = html.match(p);
  if (m) {
    console.log('FOUND:', m[0].substring(0, 200));
    const idx = m.index;
    console.log('At position:', idx);
    // Show 500 chars around it
    console.log('Context:', html.substring(Math.max(0, idx - 100), idx + 500));
    console.log('---');
  }
});

// Find all image URLs used in the page that are content images
const imgRegex = /https:\/\/accessedge-garage\.com\/wp-content\/uploads\/[^"'\s)]+/gi;
const allImgs = [...new Set(html.match(imgRegex) || [])];
console.log('\n=== ALL IMAGE URLs ===');
allImgs.forEach(u => console.log(u));

// Find heading text near the hero
const headingRegex = /<h1[^>]*>([\s\S]*?)<\/h1>/gi;
let h;
console.log('\n=== H1 HEADINGS ===');
while ((h = headingRegex.exec(html)) !== null) {
  console.log(h[1].replace(/<[^>]+>/g, '').trim());
}

const h2Regex = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
console.log('\n=== H2 HEADINGS ===');
let h2;
while ((h2 = h2Regex.exec(html)) !== null) {
  const text = h2[1].replace(/<[^>]+>/g, '').trim();
  if (text.length > 5 && text.length < 200) {
    console.log(text);
  }
}
