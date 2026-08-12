'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function GlobalBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden bg-background">
      {/* Aurora Orbs */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5],
                x: [0, 40, 0],
                y: [0, -30, 0],
              }
        }
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[10%] left-[5%] h-[45rem] w-[45rem] rounded-full bg-blue-300/30 blur-[120px] dark:bg-blue-900/20"
        aria-hidden="true"
      />
      
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.7, 0.4],
                x: [0, -50, 0],
                y: [0, 50, 0],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -right-[10%] top-[20%] h-[40rem] w-[40rem] rounded-full bg-indigo-300/30 blur-[120px] dark:bg-indigo-900/20"
        aria-hidden="true"
      />

      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.15, 1],
                opacity: [0.3, 0.6, 0.3],
                x: [0, 30, 0],
                y: [0, 30, 0],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        className="absolute -bottom-[10%] left-[30%] h-[50rem] w-[50rem] rounded-full bg-blue-200/30 blur-[120px] dark:bg-blue-900/10"
        aria-hidden="true"
      />

      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.4] dark:opacity-[0.15] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />
    </div>
  );
}
