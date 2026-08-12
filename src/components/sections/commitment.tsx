'use client';

import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { buttonVariants } from '@/components/ui/button';
import { ParticleField } from '@/components/ui/particle-field';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

export function CommitmentSection() {
  const t = useTranslations('commitment');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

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
      id="commitment"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-foreground via-foreground to-primary/80 text-background"
      aria-labelledby="commitment-title"
    >
      <ParticleField />

      <div className="relative z-10 mx-auto max-w-[1536px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <motion.div
            {...reveal(0)}
            className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"
            aria-hidden="true"
          />
          <motion.h2
            id="commitment-title"
            {...reveal(0.06)}
            className={cn(
              'text-balance text-3xl font-bold leading-tight text-background sm:text-4xl lg:text-[2.75rem]',
              isBn
                ? 'font-bn-sans tracking-tight'
                : 'font-display tracking-tight uppercase',
            )}
          >
            {t('title')}
          </motion.h2>
          <motion.p
            {...reveal(0.14)}
            className={cn(
              'mt-6 text-pretty text-lg leading-relaxed text-background/80 sm:mt-8 sm:text-xl sm:leading-[1.8]',
              isBn ? 'font-bn-serif' : 'font-body',
            )}
          >
            {t('body')}
          </motion.p>
          <motion.div {...reveal(0.24)} className="mt-8 sm:mt-10">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-11 bg-background px-6 text-base font-semibold text-foreground hover:bg-background/90 shadow-lg',
                isBn ? 'font-bn-sans' : 'font-ui',
              )}
            >
              {tNav('cta')}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
