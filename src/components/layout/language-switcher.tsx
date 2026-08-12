'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
  /** Current in-view section id — keeps locale switch on the same page section. */
  sectionId?: string;
  /** `onDark` for slate-800 / dark bands; default for light surfaces. */
  tone?: 'default' | 'onDark';
}

/**
 * Swaps between /en and /bn while staying on the same pathname + section.
 */
export function LanguageSwitcher({
  className,
  sectionId,
  tone = 'default',
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const [hash, setHash] = useState('');
  const onDark = tone === 'onDark';

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const nextLocale = locale === 'en' ? 'bn' : 'en';
  const sectionHash = hash || (sectionId ? `#${sectionId}` : '');
  const href = sectionHash ? `${pathname}${sectionHash}` : pathname;

  return (
    <Link
      href={href}
      locale={nextLocale}
      className={cn(
        'inline-flex items-center gap-1 rounded-sm font-ui text-xs font-medium tracking-wide transition-colors sm:gap-1.5 sm:text-sm',
        'focus-visible:ring-3 focus-visible:outline-none',
        onDark
          ? 'text-white hover:text-blue-400 focus-visible:ring-blue-400/60 focus-visible:ring-offset-slate-800'
          : 'text-navy-900 hover:text-blue-600 focus-visible:ring-blue-600/50 focus-visible:ring-offset-slate-50',
        'focus-visible:ring-offset-2',
        locale === 'bn' && 'font-bn-sans',
        className,
      )}
      aria-label={
        locale === 'en' ? 'Switch language to Bangla' : 'Switch language to English'
      }
    >
      <span
        className={
          locale === 'en'
            ? 'text-blue-600'
            : onDark
              ? 'text-white/50'
              : 'text-ink-muted'
        }
      >
        Eng
      </span>
      <span
        className={onDark ? 'text-white/45' : 'text-ink-muted'}
        aria-hidden="true"
      >
        ⇄
      </span>
      <span
        className={
          locale === 'bn'
            ? 'text-blue-600'
            : onDark
              ? 'text-white/50'
              : 'text-ink-muted'
        }
      >
        বাংলা
      </span>
    </Link>
  );
}
