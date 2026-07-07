import { readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Use ESM build of pdfjs-dist — use file:// URL for Windows paths
const { getDocument, GlobalWorkerOptions } = await import(
  new URL('file:///D:/hospital-authority-website-v2/node_modules/pdfjs-dist/build/pdf.mjs')
);

// Disable worker for Node environment
GlobalWorkerOptions.workerSrc = '';

async function extractText() {
  const pdfPath = path.join(__dirname, 'google-maps-reviews.pdf.pdf');
  const data = new Uint8Array(readFileSync(pdfPath));

  const loadingTask = getDocument({ data, verbosity: 0, useWorkerFetch: false, isEvalSupported: false });
  const pdf = await loadingTask.promise;

  console.log('Pages:', pdf.numPages);

  let fullText = '';

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();

    const items = textContent.items;

    // Sort: top-to-bottom by Y (PDF coords: higher Y = higher on page)
    items.sort((a, b) => {
      const yDiff = (b.transform[5] - a.transform[5]);
      if (Math.abs(yDiff) > 4) return yDiff;
      // Same line: for RTL, larger X first
      return b.transform[4] - a.transform[4];
    });

    // Group into lines
    const lines = [];
    let currentLine = [];
    let lastY = null;

    for (const item of items) {
      const y = item.transform[5];
      if (lastY === null || Math.abs(y - lastY) > 4) {
        if (currentLine.length) lines.push(currentLine.map(i => i.str).join(''));
        currentLine = [item];
        lastY = y;
      } else {
        currentLine.push(item);
      }
    }
    if (currentLine.length) lines.push(currentLine.map(i => i.str).join(''));

    const pageText = lines.filter(l => l.trim().length > 0).join('\n');
    fullText += `\n=== PAGE ${pageNum} ===\n${pageText}\n`;
  }

  writeFileSync(path.join(__dirname, 'pdfjs-extracted.txt'), fullText, 'utf8');
  console.log('Saved. Total chars:', fullText.length);
  console.log('\n--- PREVIEW (first 6000 chars) ---\n');
  console.log(fullText.slice(0, 6000));
}

extractText().catch(err => {
  console.error('ERROR:', err.message);
  process.exit(1);
});
