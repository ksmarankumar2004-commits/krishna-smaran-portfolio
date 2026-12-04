"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 border-b border-white/12 bg-[#101010]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="07"
          eyebrow="Education & Community"
          title="ACADEMIC & CAMPUS TIMELINE."
          description="Formal computer applications foundations paired with technical and cultural campus involvement."
        />

        <div className="relative border-l border-white/15 ml-2 sm:ml-4 space-y-8 pl-6 sm:pl-10">
          {PORTFOLIO_DATA.educationAndCommunity.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative border border-white/12 bg-[#151515] p-6 sm:p-8"
            >
              {/* Timeline marker */}
              <span
                className={`absolute -left-[31px] sm:-left-[47px] top-8 w-3 h-3 border ${
                  item.type === "Academic"
                    ? "bg-[#EF654A] border-[#EF654A]"
                    : "bg-[#101010] border-[#A4C8E8]"
                }`}
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#EF654A]">
                  {item.period}
                </span>

                <div className="flex items-center gap-2">
                  {item.highlight && (
                    <span className="px-2.5 py-1 border border-[#A4C8E8]/40 bg-[#A4C8E8]/10 font-mono text-[11px] text-[#A4C8E8]">
                      {item.highlight}
                    </span>
                  )}
                  <span className="px-2.5 py-1 border border-white/15 font-mono text-[11px] uppercase tracking-[0.14em] text-[#92918C]">
                    {item.type}
                  </span>
                </div>
              </div>

              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                {item.degree}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#92918C] mt-1 mb-4">
                {item.institution} — {item.location}
              </p>

              <ul className="space-y-2 border-t border-white/10 pt-4">
                {item.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#92918C] leading-relaxed"
                  >
                    <span className="text-[#EF654A] font-mono">—</span>
                    <span>{detail}</span>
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
