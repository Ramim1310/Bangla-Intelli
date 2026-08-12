'use client';

import {
  Handshake,
  LifeBuoy,
  MapPinned,
  Sparkles,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const WHY_ICONS: LucideIcon[] = [
  Sparkles,
  UserRound,
  LifeBuoy,
  Handshake,
  MapPinned,
];

export function WhyUsSection() {
  const t = useTranslations('whyUs');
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
      id="why-us"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-foreground via-foreground to-primary/80 text-background"
      aria-labelledby="why-us-title"
    >
      {/* Restrained shard motif — brand echo on the dark band */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[min(100%,28rem)] opacity-50"
        aria-hidden="true"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 420 800"
          preserveAspectRatio="xMinYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="why-us-shard"
              x1="0"
              y1="80"
              x2="420"
              y2="720"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#142B6B" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#2F6FED" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8FB6F5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 0H260L140 400L320 800H0V0Z"
            fill="url(#why-us-shard)"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1536px] gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
        {/* Asymmetric sticky intro with modern animated graphics */}
        <div className="lg:col-span-4 lg:self-start lg:sticky lg:top-28">
          
          <motion.div
            {...headerReveal(0)}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
              The Advantage
            </span>
          </motion.div>
          <motion.h2
            id="why-us-title"
            {...headerReveal(0.06)}
            className={cn(
              'text-balance text-4xl font-bold leading-[1.15] text-background sm:text-5xl lg:text-[3.25rem]',
              isBn
                ? 'font-bn-sans tracking-tight'
                : 'font-display tracking-tight uppercase',
            )}
          >
            {t.rich('title', {
              highlight: (chunks) => (
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-200 drop-shadow-sm">
                  {chunks}
                </span>
              )
            })}
          </motion.h2>

          {/* Animated Decorative Graphic */}
          <motion.div
            {...headerReveal(0.12)}
            className="mt-12 hidden lg:block"
            aria-hidden="true"
          >
            <div className="relative flex h-32 w-32 items-center justify-center">
              <motion.div 
                animate={reduceMotion ? {} : { rotate: 360 }} 
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-blue-500/30"
              />
              <motion.div 
                animate={reduceMotion ? {} : { rotate: -360 }} 
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-3 rounded-full border border-indigo-400/20"
              />
              <div className="absolute inset-0 bg-blue-500/5 blur-xl rounded-full" />
              <Sparkles className="relative h-8 w-8 text-blue-400/60" strokeWidth={1.5} />
            </div>
          </motion.div>
        </div>

        {/* Alternating icon–text rows (not a card grid) */}
        <motion.ul
          className="flex list-none flex-col gap-0 lg:col-span-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.1, delayChildren: 0.05 },
            },
          }}
        >
          {items.map((item, index) => {
            const Icon = WHY_ICONS[index] ?? Sparkles;
            const iconRight = index % 2 === 1;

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
                        hidden: { opacity: 0, y: 24 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: EASE },
                        },
                      }
                }
                className={cn(
                  'border-t border-background/20 py-7 first:border-t-0 first:pt-0 sm:py-8',
                  'last:pb-0',
                )}
              >
                <div
                  className={cn(
                    'flex flex-col gap-5 sm:items-start sm:gap-6',
                    iconRight
                      ? 'sm:flex-row-reverse'
                      : 'sm:flex-row',
                  )}
                >
                  <div
                    className={cn(
                      'flex size-12 shrink-0 items-center justify-center rounded-lg',
                      'bg-blue-600/20 text-blue-400 ring-1 ring-blue-400/25',
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </div>

                  <div className={cn(iconRight && 'sm:text-right')}>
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
                        'mt-2 max-w-xl text-pretty text-base leading-relaxed text-background/80',
                        iconRight && 'sm:ml-auto',
                        isBn ? 'font-bn-serif' : 'font-body',
                      )}
                    >
                      {item.body}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
