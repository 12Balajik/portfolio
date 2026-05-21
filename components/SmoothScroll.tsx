"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("scroll-lock", stop);
    window.addEventListener("scroll-unlock", start);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.removeEventListener("scroll-lock", stop);
      window.removeEventListener("scroll-unlock", start);
    };
  }, []);

  return null;
}
