const pdf = require('pdf-parse');
const fs = require('fs');
const path = require('path');

const pdfPath = path.join(__dirname, 'google-maps-reviews.pdf.pdf');
const buf = fs.readFileSync(pdfPath);

// pdf-parse exports object with a call signature — find the function
const pdfParse = typeof pdf === 'function' ? pdf : Object.values(pdf).find(v => typeof v === 'function');

pdfParse(buf).then(data => {
  console.log('Pages:', data.numpages);
  fs.writeFileSync(path.join(__dirname, 'extracted-full.txt'), data.text, 'utf8');
  console.log('Saved. Text length:', data.text.length);
  // Print first 3000 chars to see structure
  console.log('\n--- PREVIEW (first 3000 chars) ---\n');
  console.log(data.text.slice(0, 3000));
}).catch(err => {
  console.error('Error:', err.message);
  console.error(err.stack);
});
