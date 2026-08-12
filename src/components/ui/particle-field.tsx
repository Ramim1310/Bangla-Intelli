'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ParticleFieldProps {
  className?: string;
}

export function ParticleField({ className }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 } // Trigger when 10% visible
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Convergence state
    let convergenceProgress = reduceMotion ? 1 : 0;
    const convergenceDuration = 1600; // 1.6s
    let convergenceStartTime: number | null = null;

    // Cubic-bezier ease-out equivalent
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const initParticles = () => {
      particles = [];
      // Cap at reasonable amount based on screen size
      const numParticles = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 300);
      
      // Cluster 1 (Left/Text side)
      const cx1 = canvas.width * 0.25;
      const cy1 = canvas.height * 0.5;
      // Cluster 2 (Right side)
      const cx2 = canvas.width * 0.75;
      const cy2 = canvas.height * 0.5;

      for (let i = 0; i < numParticles; i++) {
        // Random origin for scattering anywhere on screen
        const originX = Math.random() * canvas.width;
        const originY = Math.random() * canvas.height;
        
        // Assign to a cluster
        const isCluster1 = Math.random() > 0.4; // Slightly more on the left
        const targetCx = isCluster1 ? cx1 : cx2;
        const targetCy = isCluster1 ? cy1 : cy2;
        
        // Orbit parameters (loose swirl)
        const maxRadius = Math.min(canvas.width, canvas.height) * (isCluster1 ? 0.35 : 0.25);
        // Use square root for more even distribution within the circle
        const orbitRadius = Math.sqrt(Math.random()) * maxRadius; 
        const orbitAngle = Math.random() * Math.PI * 2;
        const orbitSpeed = (Math.random() * 0.004 + 0.001) * (Math.random() > 0.5 ? 1 : -1);
        
        // Appearance
        const isAccent = Math.random() < 0.05;
        // ~25% opacity slate-400 equivalent for base, blue-500 for accent
        const color = isAccent ? 'rgba(59, 130, 246, 0.7)' : 'rgba(148, 163, 184, 0.25)';
        const size = Math.random() * 1.5 + 0.8;

        particles.push(new Particle(
          originX, originY,
          targetCx, targetCy,
          orbitRadius, orbitAngle, orbitSpeed,
          color, size
        ));
      }
    };

    class Particle {
      constructor(
        public ox: number, public oy: number,
        public tcx: number, public tcy: number,
        public orbitRadius: number,
        public angle: number,
        public speed: number,
        public color: string,
        public size: number
      ) {}

      draw(ctx: CanvasRenderingContext2D, progress: number) {
        // Update angle for ambient orbit (only drift if fully converged or close to it)
        if (progress > 0.5) {
            // scale speed by progress to smoothly start rotating
            this.angle += this.speed * ((progress - 0.5) * 2);
        }

        // Calculate target clustered position based on current angle
        const tx = this.tcx + Math.cos(this.angle) * this.orbitRadius;
        const ty = this.tcy + Math.sin(this.angle) * this.orbitRadius;

        // Interpolate between origin and target based on progress
        const x = this.ox + (tx - this.ox) * progress;
        const y = this.oy + (ty - this.oy) * progress;

        ctx.beginPath();
        ctx.arc(x, y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    const resize = () => {
      const rect = containerRef.current!.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      initParticles();
    };
    
    window.addEventListener('resize', resize);
    resize(); // Initial sizing

    const animate = (timestamp: number) => {
      // Pause if not intersecting to save CPU
      if (!isIntersecting) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      // Handle convergence animation
      if (!reduceMotion && convergenceProgress < 1) {
        if (!convergenceStartTime) convergenceStartTime = timestamp;
        const elapsed = timestamp - convergenceStartTime;
        let t = elapsed / convergenceDuration;
        if (t >= 1) t = 1;
        convergenceProgress = easeOutCubic(t);
      } else if (reduceMotion) {
        convergenceProgress = 1;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (const particle of particles) {
        particle.draw(ctx, convergenceProgress);
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isIntersecting, reduceMotion]);

  return (
    <div 
      ref={containerRef} 
      className={cn("absolute inset-0 z-0 overflow-hidden pointer-events-none", className)}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
