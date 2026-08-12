'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const t = useTranslations('about');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const reveal = (delay = 0) =>
    reduceMotion
      ? {
          initial: false as const,
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
        }
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative overflow-hidden bg-transparent py-24 sm:py-32"
      aria-labelledby="about-title"
    >
      {/* Premium Section Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-sm" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[20%] h-[1px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
      
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-60" />
      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-6 xl:col-span-5 relative z-10">
            <motion.div
              {...reveal(0)}
              className="mb-6 inline-flex items-center rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md dark:border-primary/20 dark:bg-primary/10"
              aria-hidden="true"
            >
              Who We Are
            </motion.div>

            <motion.h2
              id="about-title"
              {...reveal(0.06)}
              className={cn(
                'text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl',
                isBn
                  ? 'font-bn-sans tracking-tight'
                  : 'font-display tracking-tight',
              )}
            >
              {t('title')}
            </motion.h2>

            <motion.div
              {...reveal(0.16)}
              className={cn(
                'mt-8 relative',
                isBn ? 'font-bn-serif' : 'font-body',
              )}
            >
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full" />
              <div className="pl-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
                <p>{t('body')}</p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 xl:col-span-7 relative flex items-center justify-center lg:justify-end h-full min-h-[500px]">
            {/* Parallax Container */}
            <motion.div 
              style={{ y: reduceMotion ? 0 : y1 }}
              className="relative z-10 flex w-full max-w-lg items-center justify-center rounded-[2.5rem] border border-glass-border bg-glass-bg p-12 shadow-2xl backdrop-blur-xl dark:bg-[#111113]/80 dark:border-white/10 group"
            >
              {/* Sweeping Edge Glows */}
              <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none">
                 <div className="absolute top-0 left-1/4 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent blur-[2px] transition-all duration-1000 group-hover:translate-x-8" />
                 <div className="absolute bottom-0 right-1/4 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent blur-[2px] transition-all duration-1000 group-hover:-translate-x-8" />
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-indigo-500/10 opacity-70 rounded-[2.5rem]" />
              
              <Image
                src="/logo-icon-transparent.png"
                alt="Bangla Intelligence Icon"
                width={400}
                height={300}
                className="relative z-10 w-full h-auto drop-shadow-[0_0_30px_rgba(99,102,241,0.3)] dark:brightness-150 transition-transform duration-700 group-hover:scale-105"
              />

              {/* Floating decorative glass shapes */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 dark:bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-xl rotate-12 transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-primary/10 backdrop-blur-3xl rounded-full border border-primary/20 shadow-[0_0_40px_rgba(99,102,241,0.2)] -rotate-12 transition-transform duration-700 group-hover:translate-x-4 group-hover:-translate-y-4" />
            </motion.div>

            {/* Background Decorative Element */}
            <motion.div
              style={{ y: reduceMotion ? 0 : y2 }}
              className="absolute right-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/20 blur-[120px] dark:bg-primary/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

