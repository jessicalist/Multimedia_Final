// Generates PNG PWA icons without packages or build tools.
// Run: node tools/generate-icons.js
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const outDir = path.join(__dirname, '..', 'assets', 'icons');
fs.mkdirSync(outDir, { recursive: true });

function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const name = Buffer.from(type);
  const length = Buffer.alloc(4); length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([length, name, data, crc]);
}

function createIcon(size, maskable) {
  const pixels = Buffer.alloc(size * size * 4);
  const set = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    pixels[i] = r; pixels[i + 1] = g; pixels[i + 2] = b; pixels[i + 3] = a;
  };

  const inset = maskable ? size * 0.08 : size * 0.14;
  const radius = size * (maskable ? 0.44 : 0.22);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    set(x, y, 33, 53, 71);
  }

  // Safe-zone circle for maskable icons.
  if (maskable) {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const dx = x - size / 2, dy = y - size / 2;
      if (dx * dx + dy * dy <= radius * radius) set(x, y, 33, 53, 71);
    }
  }

  // Draw a thick coral yarn loop and golden hook-like stem.
  function line(x1, y1, x2, y2, width, r, g, b) {
    const steps = Math.ceil(Math.hypot(x2-x1, y2-y1) * 2);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, cx = x1 + (x2-x1)*t, cy = y1 + (y2-y1)*t;
      for (let oy=-width/2; oy<=width/2; oy++) for (let ox=-width/2; ox<=width/2; ox++) {
        if (ox*ox+oy*oy <= (width/2)*(width/2)) set(Math.round(cx+ox), Math.round(cy+oy), r,g,b);
      }
    }
  }
  const s = size / 128;
  line(86*s,26*s,69*s,22*s,12*s,239,115,95);
  line(69*s,22*s,43*s,45*s,12*s,239,115,95);
  line(43*s,45*s,68*s,74*s,12*s,239,115,95);
  line(68*s,74*s,94*s,82*s,12*s,239,115,95);
  line(94*s,82*s,88*s,108*s,12*s,239,115,95);
  line(79*s,18*s,99*s,43*s,8*s,244,201,93);

  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y=0; y<size; y++) { raw[y*(size*4+1)] = 0; pixels.copy(raw, y*(size*4+1)+1, y*size*4, (y+1)*size*4); }
  const signature = Buffer.from([137,80,78,71,13,10,26,10]);
  const ihdrData = Buffer.alloc(13); ihdrData.writeUInt32BE(size,0); ihdrData.writeUInt32BE(size,4); ihdrData[8]=8; ihdrData[9]=6;
  return Buffer.concat([signature, pngChunk('IHDR',ihdrData), pngChunk('IDAT',zlib.deflateSync(raw)), pngChunk('IEND',Buffer.alloc(0))]);
}

fs.writeFileSync(path.join(outDir,'icon-192.png'), createIcon(192,false));
fs.writeFileSync(path.join(outDir,'icon-512.png'), createIcon(512,false));
fs.writeFileSync(path.join(outDir,'icon-maskable-512.png'), createIcon(512,true));
console.log('Generated icon-192.png, icon-512.png, and icon-maskable-512.png');
