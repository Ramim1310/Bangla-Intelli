'use client';

import Image from 'next/image';
import { useState, useEffect, useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroBackground } from '@/components/sections/hero-background';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;
const TYPE_MS = 50;

function segmentGraphemes(text: string, locale: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    return Array.from(
      new Intl.Segmenter(locale, { granularity: 'grapheme' }).segment(text),
      (s) => s.segment,
    );
  }
  return Array.from(text);
}

export function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

  const headlineText = t('headline');
  const graphemes = useMemo(
    () => segmentGraphemes(headlineText, locale),
    [headlineText, locale],
  );
  const totalChars = graphemes.length;

  // Start at 0 so the caret never mounts before the first character.
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    setRevealedCount(0);
  }, [headlineText]);

  useEffect(() => {
    if (reduceMotion) {
      setRevealedCount(totalChars);
      return;
    }
    if (revealedCount >= totalChars) return;

    const timer = window.setTimeout(() => {
      setRevealedCount((prev) => Math.min(prev + 1, totalChars));
    }, TYPE_MS);

    return () => window.clearTimeout(timer);
  }, [revealedCount, totalChars, reduceMotion]);

  const showCursor = revealedCount > 0;
  const visibleGraphemes = graphemes.slice(0, revealedCount);

  const fadeRise = (delay: number) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-transparent"
      aria-labelledby="hero-headline"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-[1536px] flex-col items-center justify-center px-4 pt-24 pb-12 text-center sm:px-6 lg:px-8">
        {/* Brand mark — small, glowing container in light/dark mode */}
        <motion.div 
          {...fadeRise(0)} 
          className="mb-8 flex h-16 items-center justify-center rounded-2xl border border-glass-border bg-glass-bg p-4 shadow-[0_8px_32px_rgba(0,0,0,0.04)] backdrop-blur-xl dark:shadow-[0_8px_32px_rgba(255,255,255,0.02)] sm:h-20 sm:p-5"
        >
          <Image
            src="/logo-icon-transparent.png"
            alt="Bangla Intelligence"
            width={298}
            height={222}
            priority
            className="h-full w-auto object-contain dark:brightness-200"
          />
        </motion.div>

        <motion.div
          {...fadeRise(0.08)}
          className={cn(
            'mb-6 inline-flex items-center rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md dark:border-primary/20 dark:bg-primary/10 sm:text-base',
            isBn ? 'font-bn-sans tracking-wide' : 'font-ui uppercase tracking-widest',
          )}
        >
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          {t('eyebrow')}
        </motion.div>

        <motion.h1
          id="hero-headline"
          className={cn(
            'max-w-6xl w-full text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-[6rem]',
            isBn ? 'font-bn-sans' : 'font-display',
          )}
          aria-label={headlineText}
        >
          {/*
            Typed text only — untyped graphemes are not in the DOM, so they
            cannot reserve wrap space or pull the caret onto a later line.
            Caret is a trailing inline sibling, shown only after the first char.
          */}
          <span className="bg-gradient-to-br from-foreground via-foreground to-primary/80 bg-clip-text text-transparent">
            {visibleGraphemes.join('')}
          </span>
          {showCursor ? (
            <span
              aria-hidden="true"
              className="ml-[0.02em] inline-block h-[0.85em] w-[0.07em] translate-y-[0.06em] bg-primary align-baseline [animation:hero-caret-blink_0.9s_step-end_infinite]"
            />
          ) : null}
        </motion.h1>

        <motion.p
          {...fadeRise(1.5)}
          className={cn(
            'mt-6 max-w-4xl w-full text-lg leading-relaxed text-muted-foreground sm:text-xl md:text-2xl',
            isBn ? 'font-bn-serif' : 'font-body',
          )}
        >
          {t('subheadline')}
        </motion.p>

        {/* Terminal UI Component */}
        <motion.div
          {...fadeRise(1.8)}
          className="mt-8 w-full max-w-3xl text-left"
        >
          <div className="overflow-hidden rounded-xl border border-glass-border bg-[#0d0d12]/90 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#16161e]/50 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <div className="ml-2 flex-1 text-center text-xs font-medium text-slate-400 font-mono">
                bash - bangla.dev
              </div>
            </div>
            <div className="p-4 sm:p-5 font-mono text-sm sm:text-base text-slate-300 space-y-2">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center text-blue-400"
              >
                <span className="mr-2 text-primary">&gt;</span>
                <span>Initializing bangla.dev environments...</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex items-center text-slate-300"
              >
                <span className="mr-2 text-primary">&gt;</span>
                <span>Loading stack: Next.js - React - Node - Python</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="flex items-center text-slate-300"
              >
                <span className="mr-2 text-primary">&gt;</span>
                <span>Connecting to production...</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2 }}
                className="flex items-center text-emerald-400"
              >
                <span className="mr-2 text-primary">&gt;</span>
                <span>STATUS: ONLINE</span>
                <div className="ml-3 flex items-center gap-1">
                  <div className="h-4 w-12 bg-emerald-500/20 rounded-sm overflow-hidden">
                    <motion.div 
                      className="h-full bg-emerald-500" 
                      initial={{ width: 0 }} 
                      animate={{ width: "100%" }} 
                      transition={{ delay: 2.2, duration: 0.5 }} 
                    />
                  </div>
                  <span className="ml-1 text-xs">100%</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          {...fadeRise(2.2)}
          className={cn(
            'mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6',
            isBn ? 'font-bn-sans' : 'font-ui',
          )}
        >
          <a
            href="#contact"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'h-14 min-w-[200px] rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-xl transition-all hover:scale-105 hover:bg-primary/90 hover:shadow-primary/25',
            )}
          >
            {t('ctaPrimary')}
          </a>
          <a
            href="#services"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'h-14 min-w-[200px] rounded-full border border-glass-border bg-glass-bg px-8 text-base font-semibold text-foreground shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:bg-accent hover:text-accent-foreground',
            )}
          >
            {t('ctaSecondary')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

