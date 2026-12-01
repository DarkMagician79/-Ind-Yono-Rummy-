// Rasterises brand SVGs into the PNG/ICO files that browsers and social cards need. Run: node scripts/make-assets.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const fav = readFileSync('public/favicon.svg');
await sharp(fav, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(fav, { density: 600 }).resize(512, 512).png().toFile('public/logo.png');
await sharp(fav, { density: 600 }).resize(192, 192).png().toFile('public/icon-192.png');
await sharp(fav, { density: 600 }).resize(512, 512).png().toFile('public/icon-512.png');
await sharp(readFileSync('scripts/og.svg')).png({ compressionLevel: 9 }).toFile('public/og-default.png');
// ICO containing a single 32x32 PNG (valid ICO format, supported by all current browsers).
const png = await sharp(fav, { density: 300 }).resize(32, 32).png().toBuffer();
const h = Buffer.alloc(22);
h.writeUInt16LE(0, 0); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4);
h.writeUInt8(32, 6); h.writeUInt8(32, 7); h.writeUInt8(0, 8); h.writeUInt8(0, 9);
h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([h, png]));
console.log('assets written');
