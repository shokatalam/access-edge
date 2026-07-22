const fs = require('fs');

const html = fs.readFileSync('output_installation.html', 'utf8');

// Find Elementor content sections
const sections = html.match(/<div[^>]*class="[^"]*elementor-element[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/gi);
if (sections) {
  console.log(`Found ${sections.length} elementor sections`);
}

// Extract text from the main elementor content
const start = html.indexOf('data-elementor-type="wp-post"');
const end = html.indexOf('data-elementor-type="wp-page"', start + 100) > -1 ? 
  html.indexOf('data-elementor-type="wp-page"', start + 100) : 
  html.length;

const elementorContent = html.substring(start, Math.min(start + 50000, end));

// Remove all tags but keep structure
let text = elementorContent
  .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');

// Extract headings and paragraphs  
const blocks = text.match(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>|<p[^>]*>[\s\S]*?<\/p>|<li[^>]*>[\s\S]*?<\/li>|<img[^>]*>/gi);
if (blocks) {
  console.log('\n=== CONTENT BLOCKS ===');
  blocks.forEach(b => {
    const clean = b.replace(/<[^>]+>/g, '').trim();
    if (clean.length > 3) {
      console.log(clean);
    }
  });
}

// Also find all images in the content area
const contentImgs = elementorContent.match(/<img[^>]+>/gi);
if (contentImgs) {
  console.log('\n=== CONTENT IMAGES ===');
  contentImgs.forEach(img => {
    const srcMatch = img.match(/src=["']([^"']+)["']/);
    const altMatch = img.match(/alt=["']([^"']*)["']/);
    if (srcMatch) {
      console.log(`SRC: ${srcMatch[1]}${altMatch ? ', ALT: ' + altMatch[1] : ''}`);
    }
  });
}
