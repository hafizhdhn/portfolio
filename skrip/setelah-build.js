// Dijalankan setelah build: 404 tanpa JavaScript, aturan keamanan (CSP), sitemap, dan robots.
import { createHash } from 'node:crypto';
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ALAMAT, semuaAlamat } from '../app/isi/alamat.js';

const KELUARAN = 'build/client';
const alamat = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4173';

// Halaman 404 dibuat statis supaya aman ditampilkan di alamat mana pun.
const salah = (await readFile(join(KELUARAN, 'tidak-ada/index.html'), 'utf8'))
  .replace(/<script(?![^>]*src="\/awal\.js")[^>]*>[\s\S]*?<\/script>/g, '')
  .replace(/<link rel="modulepreload"[^>]*>/g, '')
  .replace('<body>', '<body class="tanpa-js">');
await writeFile(join(KELUARAN, '404.html'), salah);
await rm(join(KELUARAN, 'tidak-ada'), { recursive: true });
await rm(join(KELUARAN, '__spa-fallback.html'), { force: true });

// Tiap skrip yang ditulis langsung di HTML diberi sidik jari. Skrip lain yang menyusup tidak akan jalan.
const berkas = (await readdir(KELUARAN, { recursive: true })).filter((b) => b.endsWith('.html'));
for (const b of berkas) {
  const jalur = join(KELUARAN, b);
  const html = await readFile(jalur, 'utf8');
  const sidik = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, isi]) => `'sha256-${createHash('sha256').update(isi).digest('base64')}'`);
  const aturan = [
    "default-src 'self'", `script-src 'self' ${[...new Set(sidik)].join(' ')}`.trim(), "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'",
  ].join('; ');
  if (!html.includes('<meta charSet="utf-8"/>')) throw new Error(`Tag charset tidak ketemu di ${b}`);
  await writeFile(jalur, html.replace('<meta charSet="utf-8"/>', `<meta charSet="utf-8"/><meta http-equiv="Content-Security-Policy" content="${aturan}"/>`));
}

const pasangan = (a) => `<xhtml:link rel="alternate" hreflang="id" href="${alamat}${a.id}"/><xhtml:link rel="alternate" hreflang="en" href="${alamat}${a.en}"/>`;
const url = Object.values(ALAMAT).flatMap((a) => [a.id, a.en].map((x) => `<url><loc>${alamat}${x}</loc>${pasangan(a)}</url>`)).join('\n');
await writeFile(join(KELUARAN, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${url}\n</urlset>\n`);
await writeFile(join(KELUARAN, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${alamat}/sitemap.xml\n`);
console.log(`Selesai: ${berkas.length} halaman, ${semuaAlamat.length} alamat di sitemap.`);
