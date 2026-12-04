"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Expertise() {
  const [activeGroup, setActiveGroup] = useState<string>(
    PORTFOLIO_DATA.expertise[0].id
  );

  const selected =
    PORTFOLIO_DATA.expertise.find((g) => g.id === activeGroup) ??
    PORTFOLIO_DATA.expertise[0];

  return (
    <section
      id="expertise"
      className="py-20 sm:py-28 border-b border-white/12 bg-[#121212]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          eyebrow="Technical Expertise"
          title="STACK & CAPABILITIES."
          description="An honest index of languages, frameworks, databases, and research tools I actively build and experiment with."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Category Selector */}
          <div
            role="tablist"
            aria-label="Technical expertise categories"
            className="lg:col-span-5 border border-white/12 divide-y divide-white/12 bg-[#171717]"
          >
            {PORTFOLIO_DATA.expertise.map((group) => {
              const isSelected = group.id === activeGroup;
              return (
                <button
                  key={group.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`w-full text-left p-5 sm:p-6 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected
                      ? "bg-[#1e1e1e] border-l-2 border-l-[#EF654A]"
                      : "hover:bg-[#1a1a1a]"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? "text-[#EF654A]" : "text-[#92918C]"
                        }`}
                      >
                        {group.index}
                      </span>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold tracking-tight text-[#F4F1EA]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#92918C]">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#92918C] shrink-0 mt-1">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Detail Grid */}
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            role="tabpanel"
            className="lg:col-span-7 border border-white/12 bg-[#171717]"
          >
            <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
              <span className="text-[#EF654A]">
                INDEX // {selected.title.toUpperCase()}
              </span>
              <span className="text-[#92918C]">
                {selected.items.length} TECHNOLOGIES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-[1px] bg-white/12">
              {selected.items.map((item, idx) => (
                <div
                  key={item.name}
                  className="bg-[#171717] p-6 flex flex-col justify-between gap-3 hover:bg-[#1c1c1c] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#92918C]">
                      {selected.index}.{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="w-1.5 h-1.5 bg-[#A4C8E8]" />
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F4F1EA] mb-1">
                      {item.name}
                    </h4>
                    <p className="text-sm text-[#92918C] leading-relaxed">
                      {item.context}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
