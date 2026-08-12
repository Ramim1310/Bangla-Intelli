'use client';

import { CheckCircle2, Target } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

export function GoalsSection() {
  const t = useTranslations('goals');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

  const items = t.raw('items') as string[];

  const headerReveal = (delay = 0) =>
    reduceMotion
      ? {
          initial: false as const,
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
        }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  return (
    <section
      id="goals"
      className="relative scroll-mt-20 overflow-hidden bg-transparent"
      aria-labelledby="goals-title"
    >
      {/* Decorative background lines/glow */}
      <div className="pointer-events-none absolute inset-0 flex justify-center opacity-30 dark:opacity-20" aria-hidden="true">
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-primary to-transparent" />
        <div className="absolute top-[30%] h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>
      
      <div className="relative z-10 mx-auto max-w-[1536px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col items-center text-center">
          <motion.div
            {...headerReveal(0)}
            className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_30px_rgba(59,130,246,0.3)] text-white"
            aria-hidden="true"
          >
            <Target className="h-8 w-8" />
          </motion.div>
          <motion.h2
            id="goals-title"
            {...headerReveal(0.05)}
            className={cn(
              'text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]',
              isBn ? 'font-bn-sans tracking-tight' : 'font-display tracking-tight uppercase',
            )}
          >
            {t('title')}
          </motion.h2>
          <motion.p
            {...headerReveal(0.12)}
            className={cn(
              'mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:mt-5 sm:text-xl',
              isBn ? 'font-bn-serif' : 'font-body',
            )}
          >
            {t('intro')}
          </motion.p>
        </div>

        {/* Goals Grid */}
        <motion.ul
          className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.1, delayChildren: 0.1 },
            },
          }}
        >
          {items.map((item, index) => (
            <motion.li
              key={item}
              variants={
                reduceMotion
                  ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
                  : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }
              }
              whileHover={reduceMotion ? {} : { y: -4, scale: 1.01 }}
              className={cn(
                "group relative flex overflow-hidden rounded-2xl border border-border/50 bg-card/30 p-6 shadow-sm backdrop-blur-md transition-all hover:border-primary/40 hover:shadow-md sm:p-8",
                index % 2 === 1 ? "sm:mt-8" : "" // Staggered masonry effect on desktop
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10 flex gap-5">
                <span
                  className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                  aria-hidden="true"
                >
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <p
                  className={cn(
                    'text-pretty text-base leading-relaxed text-foreground sm:text-lg',
                    isBn ? 'font-bn-serif' : 'font-body',
                  )}
                >
                  {item}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

