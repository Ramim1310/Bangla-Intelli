'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from '@/components/layout/language-switcher';
import { NAV_ITEMS } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function SiteFooter() {
  const tFooter = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact');
  const locale = useLocale();
  const isBn = locale === 'bn';
  const year = new Date().getFullYear();

  const phoneDisplay = tContact('phone');
  const phoneHref = `tel:${phoneDisplay.replace(/[\s-]/g, '')}`;
  const email = tContact('email');
  const address = tContact('address');
  const mapsQuery =
    'Banani Corporate Area (Banani C/A), Banani, Dhaka-1213, Bangladesh';
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;

  return (
    <footer className="relative overflow-hidden bg-[#0B0F19] text-slate-300" role="contentinfo">
      {/* Background Logo Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none select-none z-0">
        <Image
          src="/logo-icon-transparent.png"
          alt=""
          width={644}
          height={202}
          className="w-[90vw] max-w-[1000px] h-auto brightness-0 invert opacity-[0.03] blur-[2px]"
          aria-hidden="true"
        />
      </div>
      {/* Top subtle border glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto max-w-[1536px] px-4 pt-20 pb-12 sm:px-6 sm:pt-24 lg:px-8">

        {/* Big Impact CTA Section */}
        <div className="mb-20 flex flex-col items-start justify-between gap-8 rounded-3xl bg-slate-900/50 p-8 ring-1 ring-white/10 md:flex-row md:items-center lg:p-12">
          <div className="max-w-2xl">
            <h2 className={cn(
              "text-3xl font-bold text-white sm:text-4xl",
              isBn ? "font-bn-sans tracking-tight" : "font-display tracking-tight"
            )}>
              {tContact('title')}
            </h2>
            <p className={cn(
              "mt-4 text-lg text-slate-400",
              isBn ? "font-bn-serif" : "font-body"
            )}>
              {tContact('subtitle')}
            </p>
          </div>
          <a
            href="#contact"
            className="group flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
          >
            {tNav('contact')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Grid Layout */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">

          {/* Brand + tagline */}
          <div className="lg:col-span-5 lg:pr-8">
            <Link
              href="/#home"
              className="inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
              aria-label="Bangla Intelligence — Home"
            >
              <Image
                src="/logo-full-transparent.png"
                alt="Bangla Intelligence"
                width={644}
                height={202}
                className="h-16 w-auto brightness-0 invert sm:h-24  "
              />
            </Link>
            <p
              className={cn(
                'mt-6 max-w-sm text-pretty text-base leading-relaxed text-slate-400',
                isBn ? 'font-bn-serif' : 'font-body',
              )}
            >
              {tFooter('tagline')}
            </p>
          </div>

          {/* Nav links */}
          <nav className="lg:col-span-3" aria-label="Footer Navigation">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul
              className={cn(
                'flex list-none flex-col gap-4',
                isBn ? 'font-bn-sans' : 'font-ui',
              )}
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
                  >
                    <span className="relative overflow-hidden">
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        {tNav(item.key)}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul
              className={cn(
                'flex list-none flex-col gap-5',
                isBn ? 'font-bn-sans' : 'font-ui',
              )}
            >
              <li>
                <a
                  href={phoneHref}
                  className="group flex items-start gap-4 rounded-lg p-2 -ml-2 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-500">{tContact('phoneLabel')}</span>
                    <span className="mt-0.5 block text-sm text-slate-300 transition-colors group-hover:text-white">{phoneDisplay}</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="group flex items-start gap-4 rounded-lg p-2 -ml-2 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-500">{tContact('emailLabel')}</span>
                    <span className="mt-0.5 block break-all text-sm text-slate-300 transition-colors group-hover:text-white">{email}</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-lg p-2 -ml-2 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-500">{tContact('addressLabel')}</span>
                    <span className="mt-0.5 block text-pretty text-sm leading-relaxed text-slate-300 transition-colors group-hover:text-white">{address}</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Language */}
        <div className="mt-20 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p
            className={cn(
              'text-sm text-slate-500',
              isBn ? 'font-bn-sans' : 'font-ui',
            )}
          >
            © {year} Bangla Intelligence Software Solutions — {tFooter('rights')}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">Language:</span>
            <LanguageSwitcher tone="onDark" />
          </div>
        </div>
      </div>
    </footer>
  );
}
