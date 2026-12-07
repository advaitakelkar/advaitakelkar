import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/* Width and height of an image in public/, read from its header at build
   time. Covers the formats the site ships: WebP, PNG, JPEG, GIF and explicit-size SVG. */
export function imageSize(publicPath: string): { width: number; height: number } | null {
  let b: Buffer;
  try { b = readFileSync(join(process.cwd(), 'public', publicPath)); } catch { return null; }
  if (publicPath.toLowerCase().endsWith('.svg')) {
    const tag = b.toString('utf8').split('<svg')[1]?.split('>')[0] ?? '';
    const dimension = (name: string) => {
      const value = tag.split(' ' + name + '=')[1];
      return value ? Number(value.split(value[0])[1]) : 0;
    };
    const width = dimension('width'), height = dimension('height');
    return width > 0 && height > 0 ? { width, height } : null;
  }
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = b.toString('ascii', 12, 16);
    if (chunk === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
    }
    if (chunk === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    return null;
  }
  if (b.toString('ascii', 0, 3) === 'GIF') return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
  if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}
