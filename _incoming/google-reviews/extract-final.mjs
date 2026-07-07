// Polyfill browser APIs needed by pdfjs-dist v5 in Node
class DOMMatrix {
  constructor(init) {
    this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0;
    this.m11=1;this.m12=0;this.m13=0;this.m14=0;
    this.m21=0;this.m22=1;this.m23=0;this.m24=0;
    this.m31=0;this.m32=0;this.m33=1;this.m34=0;
    this.m41=0;this.m42=0;this.m43=0;this.m44=1;
    this.is2D=true; this.isIdentity=true;
  }
  multiply(){return new DOMMatrix();}
  translate(){return new DOMMatrix();}
  scale(){return new DOMMatrix();}
  rotate(){return new DOMMatrix();}
  skewX(){return new DOMMatrix();}
  skewY(){return new DOMMatrix();}
  flipX(){return new DOMMatrix();}
  flipY(){return new DOMMatrix();}
  inverse(){return new DOMMatrix();}
  transformPoint(p){return {x:p?.x||0,y:p?.y||0,z:0,w:1};}
  static fromMatrix(m){return new DOMMatrix();}
  static fromFloat64Array(a){return new DOMMatrix();}
}
globalThis.DOMMatrix = DOMMatrix;
class Path2D{constructor(p){}addPath(p,m){}}
globalThis.Path2D = Path2D;
if (!globalThis.document) {
  globalThis.document = {
    createElement: () => ({
      getContext: () => null,
      style: {},
    }),
  };
}

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pdfjsModule = await import(
  new URL('file:///D:/hospital-authority-website-v2/node_modules/pdfjs-dist/legacy/build/pdf.mjs')
);
const { getDocument, GlobalWorkerOptions } = pdfjsModule;
// Point worker to the legacy worker file
GlobalWorkerOptions.workerSrc = new URL(
  'file:///D:/hospital-authority-website-v2/node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs'
).toString();

async function main() {
  const pdfPath = path.join(__dirname, 'google-maps-reviews.pdf.pdf');
  const data = new Uint8Array(readFileSync(pdfPath));

  const loadingTask = getDocument({
    data,
    verbosity: 0,
    useWorkerFetch: false,
    isEvalSupported: false,
    disableFontFace: true,
    useSystemFonts: true,
  });

  const pdf = await loadingTask.promise;
  console.log('Pages:', pdf.numPages);

  let allLines = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const tc = await page.getTextContent({ includeMarkedContent: false });

    const items = tc.items.filter(i => i.str && i.str.trim());

    // Group items into lines by Y coordinate proximity
    // For each item, get its baseline Y and X position
    const withPos = items.map(item => ({
      str: item.str,
      x: item.transform[4],
      y: Math.round(item.transform[5] * 10) / 10,
      w: item.width || 0,
    }));

    // Sort by Y descending (top of page first), then for same Y, by X descending (RTL)
    withPos.sort((a, b) => {
      const yDiff = b.y - a.y;
      if (Math.abs(yDiff) > 5) return yDiff;
      return b.x - a.x;
    });

    // Cluster into lines (items within 5 units of Y are same line)
    const lineMap = new Map();
    for (const item of withPos) {
      // Find existing line key within 5 units
      let foundKey = null;
      for (const [key] of lineMap) {
        if (Math.abs(key - item.y) <= 5) { foundKey = key; break; }
      }
      const key = foundKey ?? item.y;
      if (!lineMap.has(key)) lineMap.set(key, []);
      lineMap.get(key).push(item);
    }

    // Sort lines top to bottom, items within line RTL
    const sortedKeys = [...lineMap.keys()].sort((a, b) => b - a);
    for (const key of sortedKeys) {
      const lineItems = lineMap.get(key).sort((a, b) => b.x - a.x);
      const lineText = lineItems.map(i => i.str).join('').trim();
      if (lineText) {
        allLines.push({ page: pageNum, y: key, text: lineText });
      }
    }
  }

  // Format output
  let output = '';
  let currentPage = 0;
  for (const line of allLines) {
    if (line.page !== currentPage) {
      output += `\n===== PAGE ${line.page} =====\n`;
      currentPage = line.page;
    }
    output += line.text + '\n';
  }

  writeFileSync(path.join(__dirname, 'pdfjs-extracted.txt'), output, 'utf8');
  console.log('Saved pdfjs-extracted.txt — chars:', output.length, 'lines:', allLines.length);
  console.log('\n--- FIRST 5000 chars ---\n');
  console.log(output.slice(0, 5000));
}

main().catch(e => { console.error(e.message); console.error(e.stack); process.exit(1); });
