"use client";

import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Research() {
  const { research } = PORTFOLIO_DATA;

  return (
    <section
      id="research"
      className="py-20 sm:py-28 border-b border-white/12 bg-[#121212]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          eyebrow="Research & Experimentation"
          title="PRIVACY ENGINEERING."
          description={research.summary}
        />

        {/* Ongoing Research Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="border border-white/12 bg-[#171717] p-6 sm:p-8 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
              <span className="px-2 py-0.5 bg-[#A4C8E8]/15 border border-[#A4C8E8]/40 text-[#A4C8E8]">
                {research.stage}
              </span>
              <span className="text-[#92918C]">ACTIVE INVESTIGATION</span>
            </div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
              {research.title}
            </h3>
          </div>

          <div className="flex items-start gap-3 max-w-md p-4 border border-white/10 bg-[#121212] text-xs font-mono text-[#92918C] leading-relaxed">
            <ShieldAlert
              className="w-4 h-4 text-[#EF654A] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{research.note}</span>
          </div>
        </motion.div>

        {/* Four Research Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/12 border border-white/12">
          {research.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="bg-[#171717] p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <span className="font-mono text-xs text-[#EF654A] tracking-[0.2em]">
                  {pillar.code}
                </span>
                <h4 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F1EA]">
                  {pillar.title}
                </h4>
              </div>

              <ul className="space-y-2.5 border-t border-white/10 pt-4">
                {pillar.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 text-sm text-[#92918C]"
                  >
                    <span className="text-[#A4C8E8] font-mono">→</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
