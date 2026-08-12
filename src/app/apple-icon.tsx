import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Apple touch icon generated from the tiger icon mark. */
export default async function AppleIcon() {
  const source = await readFile(
    join(process.cwd(), 'public/logo-icon-transparent.png'),
  );

  const png = await sharp(source)
    .resize(size.width, size.height, {
      fit: 'contain',
      background: { r: 248, g: 250, b: 252, alpha: 1 },
    })
    .png()
    .toBuffer();

  return new Response(png, {
    headers: { 'Content-Type': contentType },
  });
}
