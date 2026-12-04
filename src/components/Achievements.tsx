"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 border-b border-white/12 bg-[#101010]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          eyebrow="Achievements"
          title="RECOGNITION & MILESTONES."
          description="Competitions, national hackathons, and campus leadership roles across technology and communication."
        />

        <div className="border-t border-white/12">
          {PORTFOLIO_DATA.achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group border-b border-white/12 py-6 sm:py-7 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#171717] transition-colors"
            >
              <div className="md:col-span-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#92918C]">
                <span className="text-[#EF654A]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{item.year}</span>
              </div>

              <div className="md:col-span-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 border border-white/15 bg-[#171717] font-mono text-xs uppercase tracking-[0.14em] text-[#F4F1EA] group-hover:border-[#EF654A]/60 transition-colors">
                  <Award className="w-3.5 h-3.5 text-[#EF654A]" aria-hidden="true" />
                  {item.placement}
                </span>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-semibold text-[#F4F1EA]">
                  {item.title}
                </h3>
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-xs text-[#92918C]">
                {item.organization}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
