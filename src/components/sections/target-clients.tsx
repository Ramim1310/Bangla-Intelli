'use client';

import { useState } from 'react';
import {
  Building2,
  ChevronDown,
  RefreshCw,
  Rocket,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORY_ICONS: LucideIcon[] = [
  Building2,
  ShoppingBag,
  Rocket,
  RefreshCw,
];

type Category = {
  title: string;
  items: string[];
};

export function TargetClientsSection() {
  const t = useTranslations('targetClients');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

  const categories = t.raw('categories') as Category[];
  const [openIndex, setOpenIndex] = useState(0);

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
      id="who-we-serve"
      className="relative scroll-mt-20 bg-blue-100/40"
      aria-labelledby="who-we-serve-title"
    >
      <div className="mx-auto max-w-[1536px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <motion.div
            {...headerReveal(0)}
            className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-navy-900 to-blue-600"
            aria-hidden="true"
          />
          <motion.h2
            id="who-we-serve-title"
            {...headerReveal(0.05)}
            className={cn(
              'text-balance text-3xl font-bold leading-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]',
              isBn
                ? 'font-bn-sans tracking-tight'
                : 'font-display tracking-tight uppercase',
            )}
          >
            {t('title')}
          </motion.h2>
        </div>

        {/* Mobile: accordion */}
        <motion.div
          className="mt-10 space-y-3 md:hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.06 },
            },
          }}
        >
          {categories.map((category, index) => {
            const Icon = CATEGORY_ICONS[index] ?? Building2;
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={category.title}
                variants={
                  reduceMotion
                    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
                    : {
                        hidden: { opacity: 0, y: 16 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: EASE },
                        },
                      }
                }
                className="overflow-hidden rounded-xl border border-blue-100 bg-transparent"
              >
                <button
                  type="button"
                  className={cn(
                    'flex w-full items-start gap-3 px-4 py-4 text-left',
                    'rounded-xl focus-visible:ring-3 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 focus-visible:outline-none',
                    isBn ? 'font-bn-sans' : 'font-ui',
                  )}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex((current) => (current === index ? -1 : index))
                  }
                >
                  <span
                    className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600"
                    aria-hidden="true"
                  >
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0 flex-1 text-base font-semibold text-navy-900">
                    {category.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      'mt-1 size-5 shrink-0 text-ink-muted transition-transform duration-200',
                      isOpen && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-[grid-template-rows] duration-200 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <CategoryList
                      items={category.items}
                      isBn={isBn}
                      className="border-t border-blue-100 px-4 pt-3 pb-4"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Tablet+: scannable card grid (2 → 4 columns) */}
        <motion.ul
          className="mt-12 hidden list-none gap-4 md:mt-14 md:grid md:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.08, delayChildren: 0.04 },
            },
          }}
        >
          {categories.map((category, index) => {
            const Icon = CATEGORY_ICONS[index] ?? Building2;

            return (
              <motion.li
                key={category.title}
                variants={
                  reduceMotion
                    ? {
                        hidden: { opacity: 1, y: 0 },
                        visible: { opacity: 1, y: 0 },
                      }
                    : {
                        hidden: { opacity: 0, y: 20 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: EASE },
                        },
                      }
                }
              >
                <article className="flex h-full flex-col rounded-xl border border-blue-100 bg-transparent p-5 lg:p-6">
                  <div
                    className="mb-4 flex size-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3
                    className={cn(
                      'text-base font-semibold leading-snug text-navy-900 lg:text-[0.95rem] xl:text-base',
                      isBn ? 'font-bn-sans' : 'font-ui',
                    )}
                  >
                    {category.title}
                  </h3>
                  <CategoryList
                    items={category.items}
                    isBn={isBn}
                    className="mt-4 flex-1"
                  />
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

function CategoryList({
  items,
  isBn,
  className,
}: {
  items: string[];
  isBn: boolean;
  className?: string;
}) {
  return (
    <ul className={cn('list-none space-y-2', className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            'flex gap-2 text-sm leading-snug text-ink-muted',
            isBn ? 'font-bn-serif' : 'font-body',
          )}
        >
          <span
            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-600"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

