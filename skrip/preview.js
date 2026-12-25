// Menjalankan hasil build di komputer sendiri: npm run preview, lalu buka http://localhost:4173
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const AKAR = 'build/client';
const JENIS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
const PORT = 4173;

createServer(async (minta, jawab) => {
  const alamat = normalize(decodeURIComponent(new URL(minta.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const pilihan = extname(alamat) ? [alamat] : [join(alamat, 'index.html')];
  for (const [berkas, kode] of [...pilihan.map((p) => [p, 200]), ['404.html', 404]]) {
    try {
      const isi = await readFile(join(AKAR, berkas));
      jawab.writeHead(kode, { 'Content-Type': JENIS[extname(berkas)] ?? 'application/octet-stream' });
      jawab.end(isi);
      return;
    } catch { /* coba berikutnya */ }
  }
  jawab.writeHead(404).end();
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
