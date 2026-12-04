"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-white/12 pb-8 mb-12 md:mb-16"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-[#92918C]">
          <span className="text-[#EF654A]">{index}</span>
          <span className="h-[1px] w-6 bg-white/20" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#92918C]/70">
          KRISHNA SMARAN // PORTFOLIO
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <h2 className="lg:col-span-7 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[0.98] text-[#F4F1EA]">
          {title}
        </h2>
        {description ? (
          <p className="lg:col-span-5 text-sm sm:text-base text-[#92918C] leading-relaxed max-w-xl">
            {description}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
}
