const fs = require('fs');

const html = fs.readFileSync('output_installation.html', 'utf8');

// Find elementor widget content areas - look for heading + paragraph combinations
const contentAreas = html.match(/<div[^>]*elementor-widget-container[^>]*>[\s\S]*?<\/div>\s*<\/div>/gi);
if (contentAreas) {
  console.log(`Found ${contentAreas.length} widget containers\n`);
  contentAreas.forEach((area, i) => {
    let text = area
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n')
      .replace(/<\/h[1-6]>/gi, '\n')
      .replace(/<\/li>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"')
      .replace(/&#039;/g, "'")
      .trim();
    
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length > 0) {
      console.log(`--- Widget ${i + 1} ---`);
      lines.forEach(l => console.log(l));
    }
  });
}

// Also find any images within elementor sections
const imgSection = html.match(/<div[^>]*elementor-section[^>]*>[\s\S]*?<\/section>/gi);
if (imgSection) {
  const allImgs = [];
  imgSection.forEach(sec => {
    const imgs = [...sec.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)];
    imgs.forEach(img => {
      const src = img[1];
      if (!src.includes('data:image') && !src.includes('svg')) {
        const alt = img[0].match(/alt=["']([^"']*)["']/);
        allImgs.push({ src, alt: alt ? alt[1] : '' });
      }
    });
  });
  console.log('\n=== SECTION IMAGES ===');
  [...new Map(allImgs.map(i => [i.src, i])).values()].forEach(i => console.log(`${i.src} (alt: "${i.alt}")`));
}
