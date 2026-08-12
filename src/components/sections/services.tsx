'use client';

import {
  Braces,
  Cloud,
  Globe,
  MessagesSquare,
  type LucideIcon,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICE_ICONS: LucideIcon[] = [Braces, Cloud, Globe, MessagesSquare];

const VisualGraphic = ({ index }: { index: number }) => {
  if (index === 0) {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none transition-transform duration-700 group-hover:scale-105">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/20 blur-[80px] opacity-60" />
        <div className="absolute bottom-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-[60px] opacity-40" />
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        {/* Vector Graphic for Software Development */}
        <div className="absolute top-16 right-36 w-2/3 max-w-[540px] aspect-video rotate-2 lg:translate-x-8 lg:-translate-y-4 opacity-90 transition-transform duration-700 group-hover:rotate-0">
           {/* Fake Code / Dashboard Window */}
           <div className="w-full h-full rounded-xl bg-white/40 dark:bg-slate-900/60 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-2xl overflow-hidden flex flex-col">
              {/* Header */}
              <div className="h-8 border-b border-white/30 dark:border-white/10 flex items-center px-3 gap-1.5 bg-white/20 dark:bg-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              </div>
              {/* Body Content */}
              <div className="p-5 flex-1 flex flex-col gap-3">
                 <div className="h-3 w-3/4 rounded-full bg-blue-500/30" />
                 <div className="h-3 w-1/2 rounded-full bg-primary/30" />
                 <div className="h-3 w-5/6 rounded-full bg-indigo-500/30" />
                 <div className="mt-auto flex gap-3">
                    <div className="h-16 flex-1 rounded-lg bg-blue-500/10 border border-blue-500/20" />
                    <div className="h-16 flex-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20" />
                 </div>
              </div>
           </div>
           
           {/* Floating Braces Icon */}
           <div className="absolute -left-6 top-1/3 w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 backdrop-blur-xl border border-white/60 dark:border-white/10 shadow-xl flex items-center justify-center -rotate-12 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110">
             <Braces className="w-6 h-6 text-blue-500" />
           </div>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden flex items-center justify-end pr-12 pointer-events-none transition-transform duration-700 group-hover:-translate-x-4">
         <div className="relative w-32 h-32">
            <div className="absolute inset-0 bg-primary/30 rounded-2xl rotate-12 blur-md" />
            <div className="absolute inset-0 bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl -rotate-6 shadow-2xl" />
            <div className="absolute inset-6 bg-gradient-to-br from-primary/40 to-transparent rounded-lg opacity-50" />
         </div>
      </div>
    );
  }
  if (index === 2) {
    return (
       <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none transition-transform duration-700 group-hover:scale-110">
          <div className="absolute top-[20%] left-[80%] -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full border-[1px] border-primary/10" />
          <div className="absolute top-[20%] left-[80%] -translate-x-1/2 -translate-y-1/2 w-[80%] aspect-square rounded-full border-[1px] border-primary/20" />
          <div className="absolute top-[20%] left-[80%] -translate-x-1/2 -translate-y-1/2 w-[40%] aspect-square rounded-full border-[1px] border-primary/30" />
       </div>
    );
  }
  if (index === 3) {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none transition-transform duration-700 group-hover:scale-105">
         <div className="absolute -inset-10 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-100" />
         
         {/* Vector Graphic for IT Consulting */}
         <div className="absolute right-24 top-1/3 -translate-y-1/2 flex items-center gap-6 opacity-70">
            <div className="relative">
              <div className="w-12 h-12 rounded-full border border-blue-500/40 bg-blue-500/10 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-blue-400 animate-pulse" />
              </div>
              <svg className="absolute top-1/2 left-full w-12 h-px overflow-visible">
                <line x1="0" y1="0" x2="48" y2="0" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="text-blue-500/40" />
              </svg>
            </div>
            
            <div className="w-16 h-16 rounded-full border-2 border-indigo-500/30 bg-indigo-500/5 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.2)]">
               <MessagesSquare className="w-6 h-6 text-indigo-400" />
            </div>

            <div className="relative">
              <svg className="absolute top-1/2 right-full w-12 h-px overflow-visible">
                <line x1="-48" y1="0" x2="0" y2="0" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="text-indigo-500/40" />
              </svg>
              <div className="w-10 h-10 rounded-full border border-primary/40 bg-primary/10 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-primary/60" />
              </div>
            </div>
         </div>
      </div>
    );
  }
  return null;
};

export function ServicesSection() {
  const t = useTranslations('services');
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
      id="services"
      className="relative py-24 bg-transparent"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-[1536px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl text-center mx-auto mb-16">
          <motion.div
            {...headerReveal(0)}
            className="mb-6 inline-flex items-center rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md dark:border-primary/20 dark:bg-primary/10"
            aria-hidden="true"
          >
            Capabilities
          </motion.div>

          <motion.h2
            id="services-title"
            {...headerReveal(0.05)}
            className={cn(
              'text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl',
              isBn
                ? 'font-bn-sans tracking-tight'
                : 'font-display tracking-tight',
            )}
          >
            {t('title')}
          </motion.h2>

          <motion.p
            {...headerReveal(0.12)}
            className={cn(
              'mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl',
              isBn ? 'font-bn-serif' : 'font-body',
            )}
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <motion.ul
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.1, delayChildren: 0.08 },
            },
          }}
        >
          {items.map((item, index) => {
            const Icon = SERVICE_ICONS[index] ?? Braces;
            
            // Bento Grid spanning logic for 4 items
            // 0: span 2 cols, 1: span 1, 2: span 1, 3: span 2
            let spanClass = 'md:col-span-1';
            if (index === 0) spanClass = 'md:col-span-2 md:row-span-2';
            else if (index === 3) spanClass = 'md:col-span-2';
            else spanClass = 'md:col-span-1';

            return (
              <motion.li
                key={item.title}
                className={spanClass}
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
                          transition: { duration: 0.5, ease: EASE },
                        },
                      }
                }
              >
                <article
                  className={cn(
                    'group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl border border-border/50 bg-card p-8 shadow-sm',
                    'transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:border-primary/20',
                  )}
                >
                  <VisualGraphic index={index} />
                  
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card/90 z-0" />
                  
                  <div
                    className={cn(
                      'relative z-10 mb-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20',
                      'transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary/50 group-hover:shadow-lg group-hover:shadow-primary/30',
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="size-6" strokeWidth={2} />
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3
                      className={cn(
                        'text-2xl font-bold text-foreground',
                        isBn ? 'font-bn-sans' : 'font-display',
                      )}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={cn(
                        'mt-3 text-pretty text-base leading-relaxed text-muted-foreground',
                        isBn ? 'font-bn-serif' : 'font-body',
                      )}
                    >
                      {item.body}
                    </p>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

