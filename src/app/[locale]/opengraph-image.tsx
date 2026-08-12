import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export const alt = 'Bangla Intelligence';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function OpenGraphImage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = routing.locales.includes(raw as 'en' | 'bn')
    ? raw
    : routing.defaultLocale;

  const tHero = await getTranslations({ locale, namespace: 'hero' });
  const headline = tHero('headline');
  const eyebrow = tHero('eyebrow');

  const logoData = await readFile(
    join(process.cwd(), 'public/logo-icon-transparent.png'),
  );
  const logoSrc = `data:image/png;base64,${logoData.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F8FAFC',
          padding: '64px 72px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Shard motif */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '42%',
            background: 'linear-gradient(145deg, #142B6B 0%, #2F6FED 48%, rgba(143,182,245,0) 100%)',
            clipPath: 'polygon(32% 0, 100% 0, 100% 100%, 0% 100%)',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            width={72}
            height={54}
            alt=""
            style={{ objectFit: 'contain' }}
          />
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: '#142B6B',
              letterSpacing: '-0.02em',
            }}
          >
            Bangla Intelligence
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 720, gap: 20 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: '#2F6FED',
              letterSpacing: '0.08em',
              textTransform: locale === 'bn' ? 'none' : 'uppercase',
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: locale === 'bn' ? 42 : 48,
              fontWeight: 700,
              color: '#142B6B',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              textTransform: locale === 'bn' ? 'none' : 'uppercase',
            }}
          >
            {headline}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
