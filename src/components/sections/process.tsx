'use client';

import { useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowDown } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { cn } from '@/lib/utils';

export function ProcessSection() {
  const t = useTranslations('process');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const isBn = locale === 'bn';

  const steps = t.raw('steps') as { title: string; body: string }[];
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Fallback for reduced motion
  if (reduceMotion) {
    return (
      <section id="process" className="bg-transparent py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-indigo-500" />
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">{t('title')}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t('subtitle')}</p>
        </div>
        <div className="mx-auto max-w-3xl space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="p-8 border border-border bg-card rounded-3xl shadow-sm">
              <h3 className="text-2xl font-bold text-foreground">
                <span className="text-primary mr-4">{String(index + 1).padStart(2, '0')}</span>
                {step.title}
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-transparent"
      style={{ height: `${steps.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-2xl w-full">
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-indigo-500" />
          <h2 className={cn(
            'text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl',
            isBn ? 'font-bn-sans tracking-tight' : 'font-display tracking-tight uppercase'
          )}>
            {t('title')}
          </h2>
          <p className="mt-6 text-pretty text-lg sm:text-xl text-muted-foreground">
            {t('subtitle')}
          </p>

          {/* Scroll Indicator */}
          <motion.div 
            className="mt-8 flex flex-col items-center justify-center gap-2 text-primary/80"
            style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          >
            <span className="text-sm font-medium uppercase tracking-widest font-display">Scroll to Reveal</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ArrowDown className="size-5" />
            </motion.div>
          </motion.div>
        </div>

        <div className="relative w-full max-w-4xl h-[450px] sm:h-[350px]">
          {steps.map((step, index) => (
            <StackingCard
              key={step.title}
              index={index}
              total={steps.length}
              progress={scrollYProgress}
              step={step}
              isBn={isBn}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StackingCard({
  index,
  total,
  progress,
  step,
  isBn,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  step: { title: string; body: string };
  isBn: boolean;
}) {
  const entryStart = (index - 1) / total;
  const entryEnd = index / total;
  const yOffset = 1500; // Drop-in distance guaranteed to be off-screen

  const inputs = [0];
  const yVals = [index === 0 ? 0 : yOffset];
  const scaleVals = [1];
  const opacityVals = [1];

  if (entryStart > 0 && entryStart < 1) {
    inputs.push(entryStart);
    yVals.push(yOffset);
    scaleVals.push(1);
    opacityVals.push(1);
  }

  if (entryEnd > 0 && entryEnd < 1) {
    inputs.push(entryEnd);
    yVals.push(0);
    scaleVals.push(1);
    opacityVals.push(1);
  }

  if (inputs[inputs.length - 1] !== 1) {
    inputs.push(1);
    yVals.push(index === total - 1 ? 0 : -60);
    scaleVals.push(index === total - 1 ? 1 : 0.9);
    opacityVals.push(index === total - 1 ? 1 : 0.2);
  }

  const y = useTransform(progress, inputs, yVals);
  const scale = useTransform(progress, inputs, scaleVals);
  const opacity = useTransform(progress, inputs, opacityVals);
  
  const zIndex = index;
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      className="absolute inset-0 w-full rounded-[2.5rem] border border-glass-border bg-card/80 backdrop-blur-2xl shadow-2xl p-8 sm:p-12 overflow-hidden flex flex-col sm:flex-row gap-6 sm:gap-10 items-start dark:bg-[#111113]/90"
      style={{ y, scale, opacity, zIndex, transformOrigin: 'top center' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-indigo-500/10 pointer-events-none" />

      <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-display text-xl font-bold shadow-[0_0_30px_rgba(99,102,241,0.4)]">
        {number}
      </div>

      <div className="relative z-10 flex-1 pt-2">
        <h3 className={cn('text-2xl sm:text-3xl font-bold text-foreground', isBn ? 'font-bn-sans' : 'font-display')}>
          {step.title}
        </h3>
        <p className={cn('mt-5 text-lg sm:text-xl leading-relaxed text-muted-foreground', isBn ? 'font-bn-serif' : 'font-body')}>
          {step.body}
        </p>
      </div>
    </motion.div>
  );
}

