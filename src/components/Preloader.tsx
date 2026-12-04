"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const shouldRender = visible && !prefersReducedMotion;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 bg-[#101010] border-b border-white/12 flex flex-col justify-between p-6 sm:p-10"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#92918C]">
            <span>{PORTFOLIO_DATA.identity.location}</span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="text-[#F4F1EA] hover:text-[#EF654A] transition-colors cursor-pointer"
            >
              SKIP INTRO [ESC]
            </button>
          </div>

          <div className="my-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col gap-3"
            >
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#EF654A]">
                KS // DIGITAL IDENTITY
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.04em] text-[#F4F1EA]">
                {PORTFOLIO_DATA.identity.name.toUpperCase()}
              </h2>
            </motion.div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono text-xs text-[#92918C]">
              <span>INITIALIZING INTERFACE</span>
              <span className="text-[#F4F1EA] tabular-nums">
                {String(progress).padStart(3, "0")}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#EF654A] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
