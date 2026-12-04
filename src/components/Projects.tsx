"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectCaseStudy } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { PlaceholderAction } from "./PlaceholderAction";
import { ProjectVisual } from "./ProjectVisual";
import { SectionHeader } from "./SectionHeader";

export function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-b border-white/12 bg-[#101010]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="SELECTED CASE STUDIES."
          description="Systems engineered around privacy, algorithmic routing, and structured web workflows. Click any project to inspect the full case study."
        />

        <div className="space-y-10">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`border ${
                project.featured
                  ? "border-[#EF654A]/45 bg-[#151515]"
                  : "border-white/12 bg-[#141414]"
              } p-6 sm:p-8 lg:p-10 transition-colors hover:border-white/30`}
            >
              {/* Top Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5 mb-8">
                <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#EF654A] font-bold text-sm">
                    PROJECT {project.number}
                  </span>
                  <span className="text-white/25">/</span>
                  <span className="text-[#92918C]">{project.category}</span>
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span
                    className={`px-2.5 py-1 border ${
                      project.featured
                        ? "border-[#EF654A]/50 text-[#EF654A] bg-[#EF654A]/10"
                        : "border-white/15 text-[#92918C]"
                    }`}
                  >
                    {project.status}
                  </span>
                  <span className="text-[#92918C]">{project.year}</span>
                </div>
              </div>

              {/* Split Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F4F1EA]">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm text-[#A4C8E8] tracking-wide">
                      {project.subtitle}
                    </p>
                    <p className="text-base text-[#92918C] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Key Contributions Preview */}
                  <ul className="space-y-2.5 border-t border-white/10 pt-5">
                    {project.contributions.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#F4F1EA]/85 leading-relaxed"
                      >
                        <span className="text-[#EF654A] font-mono mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 border border-white/12 bg-[#101010] font-mono text-[11px] text-[#F4F1EA]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F4F1EA] text-[#101010] font-mono text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#EF654A] transition-colors cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Project Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <PlaceholderAction
                      config={project.github}
                      icon={<GitHubIcon className="w-3.5 h-3.5" />}
                    />
                    <PlaceholderAction
                      config={project.liveDemo}
                      icon={
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      }
                    />
                  </div>
                </div>

                {/* Custom Architectural / UI Mockup */}
                <div className="lg:col-span-5">
                  <ProjectVisual type={project.visualType} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#141414] border border-white/20 p-6 sm:p-10 max-h-[90vh] overflow-y-auto space-y-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#EF654A]">
                    CASE STUDY {selectedProject.number} {"//"} {selectedProject.year}
                  </span>
                  <h3
                    id="case-study-title"
                    className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F4F1EA] mt-2"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="font-mono text-xs text-[#A4C8E8] mt-1">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="p-2 border border-white/15 text-[#F4F1EA] hover:border-[#EF654A] hover:text-[#EF654A] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ProjectVisual type={selectedProject.visualType} />

              <div className="space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#92918C]">
                  Overview
                </h4>
                <p className="text-base text-[#F4F1EA]/90 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/12 pt-6">
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#EF654A]">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#92918C] leading-relaxed"
                      >
                        <span className="text-[#EF654A] font-mono">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A4C8E8]">
                    Architecture Notes
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.architectureNotes.map((note) => (
                      <li
                        key={note}
                        className="p-3 border border-white/10 bg-[#101010] text-sm text-[#F4F1EA]/85 leading-relaxed"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                <div className="flex flex-wrap gap-3">
                  <PlaceholderAction
                    config={selectedProject.github}
                    icon={<GitHubIcon className="w-3.5 h-3.5" />}
                  />
                  <PlaceholderAction
                    config={selectedProject.liveDemo}
                    icon={
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    }
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 border border-white/15 font-mono text-xs uppercase tracking-[0.15em] text-[#92918C] hover:text-[#F4F1EA] cursor-pointer"
                >
                  Close [ESC]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
