// Polyfill
class DOMMatrix {
  constructor() { this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0; }
  multiply() { return new DOMMatrix(); }
  translate() { return new DOMMatrix(); }
  scale() { return new DOMMatrix(); }
  rotate() { return new DOMMatrix(); }
  transformPoint(p) { return {x:0,y:0,w:1}; }
}
globalThis.DOMMatrix = DOMMatrix;
class Path2D { constructor() {} addPath() {} }
globalThis.Path2D = Path2D;

console.log('Polyfills set');
import { readFileSync } from 'fs';
const { getDocument } = await import(new URL('file:///D:/hospital-authority-website-v2/node_modules/pdfjs-dist/build/pdf.mjs'));
console.log('pdfjs loaded!');
