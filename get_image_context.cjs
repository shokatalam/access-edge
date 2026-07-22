const fs = require('fs');

const html = fs.readFileSync('output_installation.html', 'utf8');

// Find Picture10 and get surrounding context
const idx = html.indexOf('Picture10-scaled.png');
if (idx > -1) {
  // Go back 2000 chars to see section structure
  const start = Math.max(0, idx - 2000);
  const end = Math.min(html.length, idx + 500);
  const context = html.substring(start, end);
  
  // Show it
  console.log('=== CONTEXT AROUND Picture10-scaled.png ===');
  console.log(context);
}
