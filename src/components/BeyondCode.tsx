"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function BeyondCode() {
  const { beyondCode } = PORTFOLIO_DATA;

  return (
    <section
      id="beyond-code"
      className="py-20 sm:py-28 border-b border-white/12 bg-[#121212]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          eyebrow="Beyond Code"
          title="VOICE, RHYTHM & FORM."
          description={beyondCode.statement}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Editorial Collage of Creative Pursuits */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-white/12 border border-white/12">
            {beyondCode.interests.map((interest, idx) => (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`bg-[#171717] p-6 flex flex-col justify-between gap-6 hover:bg-[#1c1c1c] transition-colors ${
                  idx === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span className="text-[#EF654A]">{interest.tag}</span>
                  <span className="text-[#92918C]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F1EA] mb-2">
                    {interest.title}
                  </h3>
                  <p className="text-sm text-[#92918C] leading-relaxed">
                    {interest.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Languages Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 border border-white/12 bg-[#171717]"
          >
            <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
              <span className="flex items-center gap-2 text-[#A4C8E8]">
                <Languages className="w-4 h-4" aria-hidden="true" />
                LANGUAGES
              </span>
              <span className="text-[#92918C]">
                {beyondCode.languages.length} SPOKEN / STUDYING
              </span>
            </div>

            <ul className="divide-y divide-white/12">
              {beyondCode.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="px-6 py-4 flex items-center justify-between gap-4"
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#F4F1EA]">
                    {lang.name}
                  </span>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.15em] px-2.5 py-1 border ${
                      lang.level === "Learning"
                        ? "border-[#EF654A]/40 text-[#EF654A]"
                        : "border-white/15 text-[#92918C]"
                    }`}
                  >
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
