'use client';

import {
  Award,
  ClipboardCheck,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const VALUE_ICONS: LucideIcon[] = [
  Lightbulb,
  ShieldCheck,
  Award,
  UsersRound,
  HeartHandshake,
  ClipboardCheck,
];

export function CoreValuesSection() {
  const t = useTranslations('coreValues');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

  const items = t.raw('items') as { title: string; body: string }[];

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
      id="core-values"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-foreground via-foreground to-primary/80 text-background"
      aria-labelledby="core-values-title"
    >

      <div className="relative z-10 mx-auto max-w-[1536px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <motion.div
            {...headerReveal(0)}
            className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"
            aria-hidden="true"
          />
          <motion.h2
            id="core-values-title"
            {...headerReveal(0.05)}
            className={cn(
              'text-balance text-3xl font-bold leading-tight text-background sm:text-4xl lg:text-[2.75rem]',
              isBn
                ? 'font-bn-sans tracking-tight'
                : 'font-display tracking-tight uppercase',
            )}
          >
            {t('title')}
          </motion.h2>
        </div>

        {/*
          3×2 grid on dark band — open cells (not elevated light cards)
          so this beat reads differently from Services.
        */}
        <motion.ul
          className="mt-12 grid list-none gap-px overflow-hidden rounded-xl bg-background/20 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.08, delayChildren: 0.06 },
            },
          }}
        >
          {items.map((item, index) => {
            const Icon = VALUE_ICONS[index] ?? Lightbulb;

            return (
              <motion.li
                key={item.title}
                variants={
                  reduceMotion
                    ? {
                        hidden: { opacity: 1, y: 0 },
                        visible: { opacity: 1, y: 0 },
                      }
                    : {
                        hidden: { opacity: 0, y: 22 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: EASE },
                        },
                      }
                }
                className="bg-foreground/5 backdrop-blur-sm hover:bg-foreground/10 transition-colors"
              >
                <article className="flex h-full flex-col p-6 sm:p-7 lg:p-8">
                  <div
                    className="mb-5 flex size-11 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 ring-1 ring-blue-400/25"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3
                    className={cn(
                      'text-lg font-semibold text-background sm:text-xl',
                      isBn ? 'font-bn-sans' : 'font-ui',
                    )}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-3 text-pretty text-base leading-relaxed text-background/80',
                      isBn ? 'font-bn-serif' : 'font-body',
                    )}
                  >
                    {item.body}
                  </p>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
