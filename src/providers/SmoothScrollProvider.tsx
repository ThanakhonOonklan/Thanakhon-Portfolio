'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { registerGSAP } from '@/lib/gsap';

let instance: Lenis | null = null;
/** Lets other components (e.g. Navbar) scroll through Lenis; null when reduced-motion is on. */
export const getLenis = () => instance;

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Ensure GSAP and ScrollTrigger are registered
    registerGSAP();

    // Reduced motion: keep native scrolling, no smoothing
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // custom smooth easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    instance = lenis;

    // Sync Lenis scroll events with GSAP ScrollTrigger updates
    lenis.on('scroll', ScrollTrigger.update);

    // Sync GSAP ticker with Lenis frame rendering
    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerUpdate);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return <>{children}</>;
}
