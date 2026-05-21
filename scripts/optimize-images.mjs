import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, '..', 'src', 'assets');

const images = ['bt1.png', 'bt2.png', 'bt3.png', 'bt4.png', 'bt5.png', 'bt6.png'];

async function optimizeImages() {
  console.log('🔧 Optimisation des images du Hero...\n');

  for (const img of images) {
    const inputPath = path.join(assetsDir, img);
    const baseName = path.basename(img, '.png');
    const webpPath = path.join(assetsDir, `${baseName}.webp`);
    const thumbPath = path.join(assetsDir, `${baseName}-thumb.webp`);

    if (!fs.existsSync(inputPath)) {
      console.log(`⚠️  ${img} introuvable, ignoré.`);
      continue;
    }

    const originalSize = fs.statSync(inputPath).size;

    // Full-size WebP (quality 80, max 1920px wide)
    await sharp(inputPath)
      .resize({ width: 1920, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(webpPath);

    const webpSize = fs.statSync(webpPath).size;

    // Tiny blurred thumbnail for placeholder (20px wide)
    await sharp(inputPath)
      .resize({ width: 20 })
      .webp({ quality: 30 })
      .toFile(thumbPath);

    const thumbSize = fs.statSync(thumbPath).size;

    const reduction = ((1 - webpSize / originalSize) * 100).toFixed(1);
    console.log(
      `✅ ${img} → ${baseName}.webp  |  ${(originalSize / 1024 / 1024).toFixed(2)} MB → ${(webpSize / 1024).toFixed(0)} KB  (−${reduction}%)  |  thumb: ${(thumbSize / 1024).toFixed(1)} KB`
    );
  }

  console.log('\n🎉 Optimisation terminée !');
}

optimizeImages().catch(console.error);
