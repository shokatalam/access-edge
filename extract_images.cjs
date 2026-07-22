const fs = require('fs');

const html = fs.readFileSync('output_installation.html', 'utf8');

// Extract all images
const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
const imgs = [];
let m;
while ((m = imgRegex.exec(html)) !== null) {
  const src = m[1];
  if (!src.includes('data:image') && !src.includes('svg+xml') && !src.includes('icon')) {
    imgs.push(src);
  }
}
console.log('=== ALL IMAGES ===');
[...new Set(imgs)].forEach(i => console.log(i));

// Also check background images in style attributes  
const bgRegex = /background(?:-image)?\s*:\s*url\(["']?([^"')\s]+)["']?\)/gi;
const bgs = [];
while ((m = bgRegex.exec(html)) !== null) {
  bgs.push(m[1]);
}
console.log('\n=== BACKGROUND IMAGES ===');
[...new Set(bgs)].forEach(b => console.log(b));

// Get the main content area text (between main or article tags)
const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
const articleMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
const content = mainMatch ? mainMatch[1] : (articleMatch ? articleMatch[1] : '');

if (content) {
  // Remove scripts and styles
  let text = content.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  // Get all text
  text = text.replace(/<br\s*\/?>/gi, '\n');
  text = text.replace(/<\/p>/gi, '\n\n');
  text = text.replace(/<\/div>/gi, '\n');
  text = text.replace(/<\/h[1-6]>/gi, '\n');
  text = text.replace(/<\/li>/gi, '\n');
  text = text.replace(/<[^>]+>/g, '');
  text = text.replace(/&nbsp;/g, ' ');
  text = text.replace(/&/g, '&');
  text = text.replace(/</g, '<');
  text = text.replace(/>/g, '>');
  text = text.replace(/"/g, '"');
  
  console.log('\n=== MAIN CONTENT TEXT ===');
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 2);
  console.log(lines.join('\n'));
}
