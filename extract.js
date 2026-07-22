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
    .filter(l => l.length > 0);
  
  return lines.join('\n');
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
  { file: 'output_installation.html', name: 'Installation' },
  { file: 'output_repairs.html', name: 'Repairs' },
  { file: 'output_spring.html', name: 'Spring' },
  { file: 'output_opener.html', name: 'Opener' },
  { file: 'output_emergency.html', name: 'Emergency' }
];

files.forEach(f => {
  console.log('\n' + '='.repeat(60));
  console.log(`=== ${f.name} PAGE ===`);
  console.log('='.repeat(60));
  
  const html = fs.readFileSync(f.file, 'utf8');
  const text = extractText(html);
  const images = extractImages(html);
  
  // Only show content that looks like main page content
  const lines = text.split('\n');
  const relevantLines = lines.filter(l => {
    // Skip navigation, footer, sidebar-like content
    if (l.includes('Navigation') || l.includes('Contact Info') || l.includes('Our Services') || 
        l.includes('Call us Now') || l.includes('All Services') || l.includes('Quick Links') ||
        l.length < 5) return false;
    return true;
  });
  
  // Find main content sections
  let startFound = false;
  let mainContent = [];
  for (let i = 0; i < relevantLines.length; i++) {
    const line = relevantLines[i];
    if (line.includes('Professional') || line.includes('Expert') || 
        (line.toLowerCase().includes('garage door') && line.length > 15)) {
      startFound = true;
    }
    if (startFound) {
      mainContent.push(line);
      if (mainContent.length > 200) break;
    }
  }
  
  if (mainContent.length > 0) {
    console.log(mainContent.slice(0, 100).join('\n'));
  } else {
    console.log(relevantLines.slice(0, 100).join('\n'));
  }
  
  console.log('\n--- IMAGES ---');
  images.forEach(img => console.log(img));
});
