/**
 * Arma `public/assets/perfumes-privada/` para la página privada de perfumes.
 *
 * Los 20 perfumes que ya estaban en contrarreembolso se copian desde
 * `public/assets/perfumes/`; los 17 nuevos y las 3 fichas actualizadas
 * (Cher Dieciocho, Eclaire y La Vie Est Belle L'Elixir) se convierten desde
 * las fotos de WhatsApp de `Desktop/perfumes_web_contra/`.
 *
 * El mapeo foto -> producto se verificó mirando cada imagen: vienen en orden
 * inverso al Excel `Perfumes_para_la_web.xlsx` (hoja "Subir 20").
 *
 * Uso:  node scripts/build-perfumes-privada-assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

import { PRODUCTS as CONTRA_PRODUCTS } from '../src/lib/perfumes-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_NEW = 'C:/Users/Sebastián/Desktop/perfumes_web_contra';
const EXISTING_DIR = path.resolve(__dirname, '..', 'public', 'assets', 'perfumes');
const OUT_DIR = path.resolve(__dirname, '..', 'public', 'assets', 'perfumes-privada');

const MAX_EDGE = 900;
const QUALITY = 82;

/** id -> foto cruda en SRC_NEW. Incluye los 3 que reemplazan foto de contrarreembolso. */
const NEW_PHOTOS = {
  'cher-dieciocho': 'WhatsApp Image 2026-12-09 at 19.28.10 (2).jpeg',
  'yara-elixir': 'WhatsApp Image 2026-12-09 at 19.28.10 (1).jpeg',
  'bharara-king': 'WhatsApp Image 2026-12-09 at 19.28.10.jpeg',
  '9-pm': 'WhatsApp Image 2026-12-09 at 19.28.09 (4).jpeg',
  sauvage: 'WhatsApp Image 2026-12-09 at 19.28.09 (3).jpeg',
  'le-male': 'WhatsApp Image 2026-12-09 at 19.28.09 (2).jpeg',
  imagination: 'WhatsApp Image 2026-12-09 at 19.28.09 (1).jpeg',
  torino21: 'WhatsApp Image 2026-12-09 at 19.28.09.jpeg',
  'angel-nova': 'WhatsApp Image 2026-12-09 at 19.28.08 (3).jpeg',
  eclaire: 'WhatsApp Image 2026-12-09 at 19.28.08 (2).jpeg',
  jadore: 'WhatsApp Image 2026-12-09 at 19.28.08 (1).jpeg',
  'la-vie-est-belle': 'WhatsApp Image 2026-12-09 at 19.28.08.jpeg',
  '212-sexy': 'WhatsApp Image 2026-12-09 at 19.28.07 (4).jpeg',
  'good-girl': 'WhatsApp Image 2026-12-09 at 19.28.07 (3).jpeg',
  naxos: 'WhatsApp Image 2026-12-09 at 19.28.07 (2).jpeg',
  'scandal-pour-homme': 'WhatsApp Image 2026-12-09 at 19.28.07 (1).jpeg',
  'sauvage-elixir': 'WhatsApp Image 2026-12-09 at 19.28.07.jpeg',
  'born-in-roma-extradose': 'WhatsApp Image 2026-12-09 at 19.28.06 (2).jpeg',
  'acqua-di-gio': 'WhatsApp Image 2026-12-09 at 19.28.06 (1).jpeg',
  'khamrah-waha': 'WhatsApp Image 2026-12-09 at 19.28.06.jpeg',
};

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const product of CONTRA_PRODUCTS) {
    if (NEW_PHOTOS[product.id]) continue;
    const source = path.join(EXISTING_DIR, `${product.id}.webp`);
    if (!fs.existsSync(source)) throw new Error(`Falta la foto de contrarreembolso: ${source}`);
    fs.copyFileSync(source, path.join(OUT_DIR, `${product.id}.webp`));
  }

  let bytesOut = 0;
  for (const [id, file] of Object.entries(NEW_PHOTOS)) {
    const source = path.join(SRC_NEW, file);
    if (!fs.existsSync(source)) throw new Error(`Falta la foto nueva: ${source}`);
    const info = await sharp(source)
      .rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(path.join(OUT_DIR, `${id}.webp`));
    bytesOut += info.size;
  }

  const files = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith('.webp'));
  console.log(`${files.length} imágenes -> ${OUT_DIR}`);
  console.log(`nuevas convertidas: ${Object.keys(NEW_PHOTOS).length} (${(bytesOut / 1024).toFixed(0)} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
