'use client';

import { useEffect, useState, useTransition } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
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
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  
  const [hash, setHash] = useState('');
  const [activeLocale, setActiveLocale] = useState(locale);
  const onDark = tone === 'onDark';

  // Sync internal state if external locale changes (e.g. navigation completes)
  useEffect(() => {
    setActiveLocale(locale);
  }, [locale]);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const nextLocale = activeLocale === 'en' ? 'bn' : 'en';
  const sectionHash = hash || (sectionId ? `#${sectionId}` : '');
  const href = sectionHash ? `${pathname}${sectionHash}` : pathname;

  const handleToggle = () => {
    if (isPending) return;
    
    // Optimistic UI update for instant feedback
    setActiveLocale(nextLocale);
    
    startTransition(() => {
      // Use replace so we don't build up massive history of locale toggles
      router.replace(href, { locale: nextLocale, scroll: false });
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={cn(
        'group relative inline-flex items-center rounded-full p-1 transition-all',
        onDark
          ? 'bg-slate-800/80 ring-1 ring-white/10 hover:bg-slate-800 hover:ring-white/20'
          : 'bg-slate-100 ring-1 ring-slate-200 hover:bg-slate-200/80',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        onDark
          ? 'focus-visible:ring-blue-400 focus-visible:ring-offset-[#0B0F19]'
          : 'focus-visible:ring-blue-600 focus-visible:ring-offset-white',
        className,
      )}
      aria-label={
        activeLocale === 'en' ? 'Switch language to Bangla' : 'Switch language to English'
      }
    >
      {/* Smooth Sliding Background Indicator */}
      <div
        className={cn(
          'absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
          onDark
            ? 'bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]'
            : 'bg-white shadow-sm ring-1 ring-black/5',
          activeLocale === 'en' ? 'translate-x-0' : 'translate-x-full'
        )}
      />

      <span
        className={cn(
          'relative z-10 flex w-10 items-center justify-center rounded-full py-1 text-xs font-bold tracking-wide transition-colors duration-300 sm:w-12 sm:text-sm',
          activeLocale === 'en'
            ? onDark
              ? 'text-white'
              : 'text-blue-600'
            : onDark
              ? 'text-slate-400 group-hover:text-slate-300'
              : 'text-slate-500 group-hover:text-slate-700',
        )}
      >
        EN
      </span>
      <span
        className={cn(
          'relative z-10 flex w-10 items-center justify-center rounded-full py-1 text-sm font-semibold tracking-wide transition-colors duration-300 font-bn-sans sm:w-12 sm:text-base',
          activeLocale === 'bn'
            ? onDark
              ? 'text-white'
              : 'text-blue-600'
            : onDark
              ? 'text-slate-400 group-hover:text-slate-300'
              : 'text-slate-500 group-hover:text-slate-700',
        )}
      >
        বাংলা
      </span>
    </button>
  );
}
