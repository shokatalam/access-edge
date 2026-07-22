const fs = require('fs');

const html = fs.readFileSync('output_installation.html', 'utf8');

// Find the context around each content image
const imageUrls = [
  'Garage-Door-Repairs.jpeg',
  'Picture10-scaled.png',
  'Picture1-e1773762017402.png',
  'Get-started-bg-img.jpg',
  'Our-Services-icon-6.png'
];

imageUrls.forEach(imgName => {
  const idx = html.indexOf(imgName);
  if (idx > -1) {
    const start = Math.max(0, idx - 300);
    const end = Math.min(html.length, idx + imgName.length + 300);
    const context = html.substring(start, end);
    
    // Clean up the context a bit
    console.log(`\n=== Context for: ${imgName} ===`);
    console.log(context.substring(0, 600));
    console.log('...');
  } else {
    console.log(`${imgName}: NOT FOUND`);
  }
});
