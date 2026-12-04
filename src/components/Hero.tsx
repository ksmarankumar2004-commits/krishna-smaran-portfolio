"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PlaceholderAction } from "./PlaceholderAction";

function HeroSculpture() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = [
    { id: "FULL-STACK", x: 96, y: 88, label: "Next.js / FastAPI / SQL" },
    { id: "AI & NER", x: 304, y: 120, label: "spaCy / Gemma 3 4B" },
    { id: "PRIVACY", x: 220, y: 248, label: "PII-Guard De-identification" },
    { id: "SYSTEMS", x: 112, y: 318, label: "Graphs / Security / DBs" },
  ];

  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px] border border-white/12 bg-[#141414] editorial-grid-bg overflow-hidden flex flex-col justify-between p-5">
      {/* Top Technical Bar */}
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#92918C] z-10">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#EF654A]" />
          SYSTEM_TOPOLOGY // KS-26
        </span>
        <span className="text-[#A4C8E8]">INTERACTIVE DIAGRAM</span>
      </div>

      {/* Center Abstract Architectural SVG */}
      <div className="relative flex-1 flex items-center justify-center my-2">
        <svg
          viewBox="0 0 400 380"
          className="w-full max-w-[380px] h-auto"
          role="img"
          aria-label="Abstract geometric system diagram representing full-stack engineering, AI, and privacy research"
        >
          {/* Outer rotating orbital ring */}
          <motion.circle
            cx="200"
            cy="190"
            r="142"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "200px 190px" }}
          />
          <motion.circle
            cx="200"
            cy="190"
            r="96"
            fill="none"
            stroke="rgba(239,101,74,0.3)"
            strokeWidth="1"
            strokeDasharray="3 9"
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "200px 190px" }}
          />

          {/* Crosshairs */}
          <line x1="200" y1="24" x2="200" y2="356" stroke="rgba(255,255,255,0.08)" />
          <line x1="34" y1="190" x2="366" y2="190" stroke="rgba(255,255,255,0.08)" />

          {/* Connecting edges between nodes */}
          <path
            d="M96 88 L304 120 L220 248 L112 318 Z"
            fill="rgba(239, 101, 74, 0.04)"
            stroke="rgba(244, 241, 234, 0.28)"
            strokeWidth="1.25"
          />
          <line
            x1="96"
            y1="88"
            x2="220"
            y2="248"
            stroke="#A4C8E8"
            strokeOpacity="0.35"
            strokeDasharray="4 4"
          />

          {/* Central core */}
          <rect
            x="176"
            y="166"
            width="48"
            height="48"
            fill="#101010"
            stroke="#EF654A"
            strokeWidth="1.5"
          />
          <text
            x="200"
            y="195"
            textAnchor="middle"
            fill="#F4F1EA"
            fontSize="13"
            fontFamily="monospace"
            fontWeight="700"
          >
            KS
          </text>

          {/* Interactive Nodes */}
          {nodes.map((node) => {
            const isHovered = hoveredNode === node.id;
            return (
              <g
                key={node.id}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isHovered ? 18 : 13}
                  fill="#101010"
                  stroke={isHovered ? "#EF654A" : "#F4F1EA"}
                  strokeWidth={isHovered ? 2 : 1.25}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="4"
                  fill={isHovered ? "#EF654A" : "#A4C8E8"}
                />
                <text
                  x={node.x}
                  y={node.y - 22}
                  textAnchor="middle"
                  fill={isHovered ? "#EF654A" : "#F4F1EA"}
                  fontSize="10"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Readout */}
      <div className="border-t border-white/12 pt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] z-10">
        <span className="text-[#92918C]">
          {hoveredNode
            ? nodes.find((n) => n.id === hoveredNode)?.label
            : "HOVER NODES TO INSPECT FOCUS AREAS"}
        </span>
        <span className="text-[#F4F1EA]">{PORTFOLIO_DATA.identity.coordinates}</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 sm:pt-28 pb-16 border-b border-white/12 editorial-grid-bg flex flex-col justify-between"
    >
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-12">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5 font-mono text-xs uppercase tracking-[0.16em]"
        >
          <div className="flex items-center gap-2.5 text-[#F4F1EA]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF654A] opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#EF654A]" />
            </span>
            <span>{PORTFOLIO_DATA.identity.status}</span>
          </div>

          <div className="flex items-center gap-2 text-[#92918C]">
            <MapPin className="w-3.5 h-3.5 text-[#EF654A]" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.identity.location}</span>
          </div>
        </motion.div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end my-auto py-4">
          <div className="lg:col-span-7 space-y-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#EF654A]"
            >
              {PORTFOLIO_DATA.identity.name.toUpperCase()} — PORTFOLIO 2026
            </motion.p>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2.8rem,7.2vw,6.4rem)] font-bold tracking-[-0.04em] leading-[0.9] text-[#F4F1EA]">
              {PORTFOLIO_DATA.identity.heroHeadline.map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.14 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block ${i === 2 ? "text-[#EF654A]" : ""}`}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="space-y-3 max-w-2xl"
            >
              <p className="text-lg sm:text-xl text-[#F4F1EA]/90 leading-relaxed font-normal">
                {PORTFOLIO_DATA.identity.heroSubheadline}
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#92918C]">
                {PORTFOLIO_DATA.identity.heroSupporting}
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#EF654A] text-[#101010] font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#f47c64] transition-colors"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 bg-[#171717] text-[#F4F1EA] font-mono text-xs uppercase tracking-[0.16em] hover:border-[#F4F1EA] transition-colors"
              >
                <span>About Me</span>
              </a>
            </motion.div>
          </div>

          {/* Right Interactive Architectural Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="lg:col-span-5"
          >
            <HeroSculpture />
          </motion.div>
        </div>

        {/* Bottom Placeholders / Socials Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="border-t border-white/12 pt-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <PlaceholderAction
              config={PORTFOLIO_DATA.links.resume}
              icon={<FileText className="w-3.5 h-3.5" aria-hidden="true" />}
            />
            <PlaceholderAction
              config={PORTFOLIO_DATA.links.github}
              icon={<GitHubIcon className="w-3.5 h-3.5" />}
            />
            <PlaceholderAction
              config={PORTFOLIO_DATA.links.linkedin}
              icon={<LinkedInIcon className="w-3.5 h-3.5" />}
            />
          </div>

          <a
            href="#about"
            className="font-mono text-xs uppercase tracking-[0.18em] text-[#92918C] hover:text-[#EF654A] transition-colors"
          >
            SCROLL TO EXPLORE ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}
