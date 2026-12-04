"use client";

import type { ProjectCaseStudy } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectCaseStudy["visualType"];
}

/**
 * Bespoke CSS/SVG architectural & UI mockups representing each project
 * without relying on generic stock photography.
 */
export function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === "pii-guard") {
    return (
      <div className="relative w-full h-full min-h-[260px] bg-[#121212] border border-white/12 p-5 flex flex-col justify-between overflow-hidden editorial-grid-bg group">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#92918C] border-b border-white/10 pb-3">
          <span className="flex items-center gap-2 text-[#EF654A]">
            <span className="w-2 h-2 bg-[#EF654A]" />
            PII-GUARD // HYBRID PIPELINE
          </span>
          <span className="text-[#A4C8E8]">FASTAPI · SPACY · GEMMA 3 4B</span>
        </div>

        <div className="my-4 space-y-3 font-mono text-xs">
          <div className="p-3 bg-[#181818] border border-white/10 text-[#92918C]">
            <span className="text-[#F4F1EA]">INPUT STREAM:</span>{" "}
            &quot;Contact <span className="bg-[#EF654A]/20 text-[#EF654A] px-1">Aarav Sharma</span> at{" "}
            <span className="bg-[#A4C8E8]/20 text-[#A4C8E8] px-1">aarav@example.in</span>&quot;
          </div>

          <div className="grid grid-cols-3 gap-2 text-[10px] uppercase tracking-wider">
            <div className="p-2.5 border border-white/12 bg-[#161616]">
              <div className="text-[#EF654A] mb-1">01. REGEX</div>
              <div className="text-[#92918C]">Pattern Match</div>
            </div>
            <div className="p-2.5 border border-white/12 bg-[#161616]">
              <div className="text-[#A4C8E8] mb-1">02. SPACY NER</div>
              <div className="text-[#92918C]">Entity Tagging</div>
            </div>
            <div className="p-2.5 border border-white/12 bg-[#161616]">
              <div className="text-[#F4F1EA] mb-1">03. GEMMA 3</div>
              <div className="text-[#92918C]">Context Pass</div>
            </div>
          </div>

          <div className="p-3 bg-[#181818] border border-[#EF654A]/40 text-[#F4F1EA]">
            <span className="text-[#EF654A]">TOKENIZED:</span>{" "}
            &quot;Contact [PERSON_01] at [EMAIL_01]&quot;{" "}
            <span className="text-[#A4C8E8] ml-1">✓ VERIFIED</span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#92918C] border-t border-white/10 pt-2.5">
          <span>SQLITE JOB TRACKING</span>
          <span>RESIDUAL AUDIT ENABLED</span>
        </div>
      </div>
    );
  }

  if (type === "travel-planner") {
    return (
      <div className="relative w-full h-full min-h-[260px] bg-[#121212] border border-white/12 p-5 flex flex-col justify-between overflow-hidden editorial-grid-bg">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#92918C] border-b border-white/10 pb-3">
          <span className="text-[#A4C8E8]">KARNATAKA GRAPH // DIJKSTRA</span>
          <span>BENGALURU &amp; MYSURU DIVISIONS</span>
        </div>

        <div className="my-2 flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 360 180"
            className="w-full h-auto max-h-[175px]"
            role="img"
            aria-label="Graph representation of Karnataka district routes"
          >
            {/* Secondary edges */}
            <line x1="65" y1="130" x2="155" y2="50" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
            <line x1="155" y1="50" x2="285" y2="55" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
            <line x1="175" y1="138" x2="290" y2="128" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />

            {/* Highlighted Shortest Path */}
            <path
              d="M65 130 L175 138 L225 90 L285 55"
              fill="none"
              stroke="#EF654A"
              strokeWidth="2.5"
              strokeDasharray="5 3"
            />

            {/* Nodes */}
            {[
              { x: 65, y: 130, name: "MYSURU", active: true },
              { x: 175, y: 138, name: "MANDYA", active: true },
              { x: 155, y: 50, name: "HASSAN", active: false },
              { x: 225, y: 90, name: "RAMANAGARA", active: true },
              { x: 285, y: 55, name: "BENGALURU", active: true },
              { x: 290, y: 128, name: "KOLAR", active: false },
            ].map((city) => (
              <g key={city.name}>
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={city.active ? 6 : 4.5}
                  fill={city.active ? "#EF654A" : "#171717"}
                  stroke={city.active ? "#F4F1EA" : "#92918C"}
                  strokeWidth="1.5"
                />
                <text
                  x={city.x}
                  y={city.y - 11}
                  textAnchor="middle"
                  fill={city.active ? "#F4F1EA" : "#92918C"}
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {city.name}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#92918C] border-t border-white/10 pt-2.5">
          <span>SHORTEST PATH SOLVER</span>
          <span className="text-[#EF654A]">INTERACTIVE ROUTE EXPLORER</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[260px] bg-[#121212] border border-white/12 p-5 flex flex-col justify-between overflow-hidden editorial-grid-bg">
      <div className="flex items-center justify-between font-mono text-[11px] text-[#92918C] border-b border-white/10 pb-3">
        <span className="text-[#F4F1EA]">SCHOLARHUB // ROLE ARCHITECTURE</span>
        <span className="text-[#A4C8E8]">ERD · DFD · CSRF</span>
      </div>

      <div className="my-4 grid grid-cols-2 gap-3 font-mono text-[11px]">
        <div className="p-3.5 border border-white/15 bg-[#171717] space-y-2">
          <div className="text-[#EF654A] uppercase tracking-wider">Student Portal</div>
          <div className="text-[#92918C] text-[10px] leading-relaxed">
            Discovery · Eligibility · Application Submission
          </div>
        </div>
        <div className="p-3.5 border border-white/15 bg-[#171717] space-y-2">
          <div className="text-[#A4C8E8] uppercase tracking-wider">Admin Console</div>
          <div className="text-[#92918C] text-[10px] leading-relaxed">
            Scholarship CRUD · Review · Verification
          </div>
        </div>
        <div className="col-span-2 p-3 border border-white/12 bg-[#141414] flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#92918C]">
          <span>ENTITIES:</span>
          <span className="text-[#F4F1EA]">USERS</span>
          <span className="text-[#F4F1EA]">SCHOLARSHIPS</span>
          <span className="text-[#F4F1EA]">APPLICATIONS</span>
          <span className="text-[#F4F1EA]">ADMIN</span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#92918C] border-t border-white/10 pt-2.5">
        <span>ROLE-BASED WORKFLOWS</span>
        <span>FUNCTIONAL TESTED</span>
      </div>
    </div>
  );
}
