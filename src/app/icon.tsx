import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

/** Favicon generated from the tiger icon mark. */
export default async function Icon() {
  const source = await readFile(
    join(process.cwd(), 'public/logo-icon-transparent.png'),
  );

  const png = await sharp(source)
    .resize(size.width, size.height, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  return new Response(png, {
    headers: { 'Content-Type': contentType },
  });
}
