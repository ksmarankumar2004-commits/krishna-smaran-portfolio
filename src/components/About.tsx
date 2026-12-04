"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-white/12 bg-[#101010]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="CURIOSITY, SYSTEMS & CRAFT."
          description="Building reliable software while exploring artificial intelligence, privacy engineering, and creative expression."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Lead + Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl leading-[1.3] text-[#F4F1EA] font-medium">
              {PORTFOLIO_DATA.about.lead}
            </p>

            <div className="space-y-4 text-base sm:text-lg text-[#92918C] leading-relaxed border-l-2 border-[#EF654A]/60 pl-5">
              {PORTFOLIO_DATA.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Editorial Index Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 border border-white/12 bg-[#171717]"
          >
            <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
              <span className="text-[#EF654A]">PROFILE_DOSSIER</span>
              <span className="text-[#92918C]">BENGALURU, IN</span>
            </div>

            <dl className="divide-y divide-white/12">
              {PORTFOLIO_DATA.about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#92918C]">
                    {fact.label}
                  </dt>
                  <dd className="text-sm sm:text-base text-[#F4F1EA] font-medium sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
