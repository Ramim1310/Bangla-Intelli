import type { Metadata } from 'next';
import {
  Outfit,
  Plus_Jakarta_Sans,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
} from 'next/font/google';
import { getLocale } from 'next-intl/server';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { ThemeProvider } from '@/components/providers/theme-provider';
import './globals.css';

const outfitFont = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display-face',
  display: 'swap',
});

const plusJakartaSansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body-face',
  display: 'swap',
});

const plusJakartaSansUIFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ui-face',
  display: 'swap',
});

const notoSansBengaliFont = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600'],
  variable: '--font-bn-sans-face',
  display: 'swap',
});

const notoSerifBengaliFont = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600'],
  variable: '--font-bn-serif-face',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `${SITE_NAME} — Software Solutions, Built for Bangladesh`,
  },
  description:
    'Bangla Intelligence Software Solutions — custom software, SaaS platforms, and digital products for Bangladeshi businesses. Based in Dhaka.',
};

const fontVariables = [
  outfitFont.variable,
  plusJakartaSansFont.variable,
  plusJakartaSansUIFont.variable,
  notoSansBengaliFont.variable,
  notoSerifBengaliFont.variable,
].join(' ');

/**
 * Root layout sets <html lang> from the active next-intl locale.
 */
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <body 
        className="flex min-h-full flex-col overflow-x-hidden bg-background text-foreground"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
