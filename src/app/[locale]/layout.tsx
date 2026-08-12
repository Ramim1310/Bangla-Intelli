import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { GlobalBackground } from '@/components/layout/global-background';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { MotionProvider } from '@/components/providers/motion-provider';
import { routing } from '@/i18n/routing';
import { SITE_NAME, SITE_URL } from '@/lib/site';

type Locale = (typeof routing.locales)[number];

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (routing.locales.includes(raw as Locale)
    ? raw
    : routing.defaultLocale) as Locale;

  const tHero = await getTranslations({ locale, namespace: 'hero' });
  const tAbout = await getTranslations({ locale, namespace: 'about' });

  const title = `${SITE_NAME} — ${tHero('eyebrow')}`;
  // Prefer about.body for richer SEO description; trim to a sensible length
  const description =
    tAbout('body').length > 160
      ? `${tAbout('body').slice(0, 157).trim()}…`
      : tAbout('body');

  const canonical = `${SITE_URL}/${locale}`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/en`,
        bn: `${SITE_URL}/bn`,
        'x-default': `${SITE_URL}/en`,
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'bn' ? 'bn_BD' : 'en_US',
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      // opengraph-image.tsx in this segment is picked up automatically;
      // explicit path keeps crawlers happy when absolute URLs are required
      images: [
        {
          url: `${SITE_URL}/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/${locale}/opengraph-image`],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <MotionProvider>
        <a
          href="#main-content"
          className="font-ui fixed top-3 left-3 z-[100] -translate-y-16 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white opacity-0 shadow-lg transition-[transform,opacity] focus:translate-y-0 focus:opacity-100 focus:outline-none focus-visible:ring-3 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        >
          Skip to content
        </a>
        <GlobalBackground />
        <SiteHeader />
        <div id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <SiteFooter />
        <WhatsAppButton />
      </MotionProvider>
    </NextIntlClientProvider>
  );
}
