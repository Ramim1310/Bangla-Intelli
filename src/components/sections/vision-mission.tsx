'use client';

import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

export function VisionMissionSection() {
  const tVision = useTranslations('vision');
  const tMission = useTranslations('mission');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

  const missionPoints = tMission.raw('points') as string[];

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
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <section
      id="vision-mission"
      className="relative scroll-mt-20 overflow-hidden bg-transparent"
      aria-label="Vision and Mission"
    >
      {/* Animated Background Gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-[10%] top-0 h-[40rem] w-[40rem] rounded-full bg-blue-400/10 blur-[100px] dark:bg-blue-600/10"
        />
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -right-[10%] bottom-0 h-[30rem] w-[30rem] rounded-full bg-indigo-400/10 blur-[100px] dark:bg-indigo-600/10"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1536px] px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Vision Card */}
          <motion.article
            {...reveal(0)}
            whileHover={reduceMotion ? {} : { y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card/40 p-8 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:shadow-primary/5 sm:p-12"
            aria-labelledby="vision-title"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <div className="relative z-10">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                <Eye className="h-8 w-8" strokeWidth={1.5} />
              </div>
              <h2
                id="vision-title"
                className={cn(
                  'text-3xl font-bold leading-none text-foreground sm:text-4xl lg:text-5xl',
                  isBn ? 'font-bn-sans tracking-tight' : 'font-display tracking-tight uppercase',
                )}
              >
                {tVision('title')}
              </h2>
              <div
                className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-blue-400 transition-all duration-300 group-hover:w-24"
                aria-hidden="true"
              />
              <p
                className={cn(
                  'mt-8 max-w-xl text-pretty text-lg leading-[1.85] text-muted-foreground sm:mt-10 sm:text-xl sm:leading-[1.9]',
                  isBn ? 'font-bn-serif' : 'font-body',
                )}
              >
                {tVision.rich('body1', {
                  b: (chunks) => <strong className="font-semibold text-foreground dark:text-slate-200">{chunks}</strong>,
                })}
              </p>
              <p
                className={cn(
                  'mt-4 max-w-xl text-pretty text-lg leading-[1.85] text-muted-foreground sm:text-xl sm:leading-[1.9]',
                  isBn ? 'font-bn-serif' : 'font-body',
                )}
              >
                {tVision.rich('body2', {
                  b: (chunks) => <strong className="font-semibold text-foreground dark:text-slate-200">{chunks}</strong>,
                })}
              </p>
            </div>
          </motion.article>

          {/* Mission Card */}
          <motion.article
            {...reveal(0.12)}
            whileHover={reduceMotion ? {} : { y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card/40 p-8 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:shadow-primary/5 sm:p-12"
            aria-labelledby="mission-title"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <div className="relative z-10">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500 ring-1 ring-blue-500/20">
                <Target className="h-8 w-8" strokeWidth={1.5} />
              </div>
              <h2
                id="mission-title"
                className={cn(
                  'text-3xl font-bold leading-none text-foreground sm:text-4xl lg:text-5xl',
                  isBn ? 'font-bn-sans tracking-tight' : 'font-display tracking-tight uppercase',
                )}
              >
                {tMission('title')}
              </h2>
              <div
                className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-400 transition-all duration-300 group-hover:w-24"
                aria-hidden="true"
              />
              <ul className="mt-8 list-none space-y-6 sm:mt-10 sm:space-y-8">
                {missionPoints.map((_, index) => (
                  <li key={index} className="relative flex gap-4">
                    <span
                      className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                      aria-hidden="true"
                    />
                    <p
                      className={cn(
                        'text-pretty text-lg leading-[1.85] text-muted-foreground sm:text-xl sm:leading-[1.9]',
                        isBn ? 'font-bn-serif' : 'font-body',
                      )}
                    >
                      {tMission.rich(`points.${index}`, {
                        b: (chunks) => <strong className="font-semibold text-foreground dark:text-slate-200">{chunks}</strong>
                      })}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

