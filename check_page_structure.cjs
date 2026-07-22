const fs = require('fs');

const html = fs.readFileSync('output_installation.html', 'utf8');

// Find the elementor section that has the actual page content (after header, before footer)
// Look for the main content wrapper
const mainContent = html.match(/data-elementor-type="wp-post"[\s\S]*?data-elementor-type="wp-page"/i);
if (!mainContent) {
  // Try to find the content between header and footer
  const headerEnd = html.indexOf('</header>');
  const footerStart = html.indexOf('<footer');
  if (headerEnd > -1 && footerStart > -1) {
    const pageContent = html.substring(headerEnd + 9, footerStart);
    
    // Find all image tags in this section
    const imgs = [...pageContent.matchAll(/<img[^>]+>/gi)];
    console.log(`Found ${imgs.length} images in main content`);
    imgs.forEach((img, i) => {
      const tag = img[0];
      const srcMatch = tag.match(/src=["']([^"']+)["']/);
      const altMatch = tag.match(/alt=["']([^"']*)["']/);
      const dataLazySrc = tag.match(/data-lazy-src=["']([^"']+)["']/);
      const src = srcMatch ? srcMatch[1] : (dataLazySrc ? dataLazySrc[1] : 'NO SRC');
      const alt = altMatch ? altMatch[1] : '';
      if (!src.includes('data:image') && !src.includes('svg')) {
        console.log(`  ${i+1}. SRC: ${src}`);
        if (alt) console.log(`     ALT: ${alt}`);
      }
    });

    // Also find background images
    const bgs = [...pageContent.matchAll(/url\(["']?([^"')]+\.(jpg|jpeg|png|webp|gif))["']?\)/gi)];
    if (bgs.length > 0) {
      console.log(`\nBackground images in content:`);
      [...new Set(bgs.map(b => b[1]))].forEach(b => console.log(`  ${b}`));
    }

    // Find elementor headings
    const headings = [...pageContent.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)];
    console.log(`\nHeadings in content:`);
    headings.forEach(h => {
      const text = h[2].replace(/<[^>]+>/g, '').trim();
      if (text.length > 0 && text.length < 200) {
        console.log(`  H${h[1]}: ${text}`);
      }
    });

    // Find paragraphs
    const paragraphs = [...pageContent.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
    console.log(`\nParagraphs in content:`);
    paragraphs.forEach(p => {
      const text = p[1].replace(/<[^>]+>/g, '').trim();
      if (text.length > 10 && text.length < 500) {
        console.log(`  ${text.substring(0, 200)}`);
      }
    });
  }
}
