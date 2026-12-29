// Pravi WebP verzije slika iz članaka: public/slike/clanci/<ime>.webp (do 1200 px) i <ime>-800.webp, i upisuje
// dimenzije veće u src/lib/postImages.json. Original (jpg) ostaje: on je u Markdownu i u og:image.
// Bez argumenata pravi samo nove i zamijenjene slike; `-- --sve` pravi sve iznova. Potreban je `cwebp` (brew install webp).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const postsDir = path.join(root, 'src/content/posts');
const outDir = path.join(root, 'public/slike/clanci');
const manifestFile = path.join(root, 'src/lib/postImages.json');
const LARGE = 1200;
const SMALL = 800; // isto kao SMALL_WIDTH u src/lib/postImages.ts
const PARALLEL = 4;
const run = promisify(execFile);
const all = process.argv.includes('--sve');

const old = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};
const sources = new Set();
for (const file of fs.readdirSync(postsDir, { recursive: true })) {
  if (!file.endsWith('.md')) continue;
  const text = fs.readFileSync(path.join(postsDir, file), 'utf8');
  for (const m of text.matchAll(/!\[[^\]]*\]\((\/slike\/[^\s)]+)/g)) sources.add(m[1]);
}

const byName = new Map();
const manifest = {};
const queue = [];
fs.mkdirSync(outDir, { recursive: true });
for (const src of [...sources].sort()) {
  const name = path.parse(src).name;
  if (byName.has(name)) throw new Error(`Slike ${byName.get(name)} i ${src} imaju isto ime; preimenuj jednu.`);
  byName.set(name, src);
  const input = path.join(root, 'public', src);
  const hash = crypto.createHash('sha256').update(fs.readFileSync(input)).digest('hex').slice(0, 8);
  const large = path.join(outDir, `${name}.webp`);
  const small = path.join(outDir, `${name}-${SMALL}.webp`);
  if (!all && old[src]?.[2] === hash && fs.existsSync(large) && fs.existsSync(small)) {
    manifest[src] = old[src];
    continue;
  }
  manifest[src] = null; // čuva redoslijed dok slika ne bude gotova
  queue.push(async () => {
    await encode(input, large);
    if (webpSize(large)[0] > LARGE) await encode(input, large, LARGE); // manje slike se ne uvećavaju
    await encode(input, small, SMALL);
    manifest[src] = [...webpSize(large), hash];
  });
}
const made = queue.length;
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await job();
  }),
);
const rows = Object.entries(manifest).map(([src, v]) => `  ${JSON.stringify(src)}: ${JSON.stringify(v)}`);
fs.writeFileSync(manifestFile, `{\n${rows.join(',\n')}\n}\n`);
console.log(`Slika u člancima: ${sources.size}, napravljeno: ${made}`);

function encode(input, output, width) {
  return run('cwebp', ['-quiet', '-q', '78', ...(width ? ['-resize', String(width), '0'] : []), input, '-o', output]);
}

function webpSize(file) {
  const b = fs.readFileSync(file);
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  throw new Error(`${file}: nepoznat WebP format "${kind}"`);
}
