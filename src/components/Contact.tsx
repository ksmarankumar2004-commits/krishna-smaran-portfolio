"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PlaceholderAction } from "./PlaceholderAction";

type EmailKey = "personal" | "academic";

export function Contact() {
  const [copiedKey, setCopiedKey] = useState<EmailKey | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (key: EmailKey, value: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      // Clipboard write denied; fail silently without breaking UI
    }
  };

  const personalEmail = PORTFOLIO_DATA.links.email;
  const academicEmail = PORTFOLIO_DATA.links.collegeEmail;
  const linkedin = PORTFOLIO_DATA.links.linkedin;
  const github = PORTFOLIO_DATA.links.github;

  const personalAddress = personalEmail.displayValue ?? "";
  const academicAddress = academicEmail.displayValue ?? "";

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 border-b border-white/12 bg-[#121212] editorial-grid-bg"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="space-y-10"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#92918C]">
            <span className="text-[#EF654A]">08</span>
            <span className="h-[1px] w-6 bg-white/20" aria-hidden="true" />
            <span>Contact &amp; Collaboration</span>
          </div>

          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.94] text-[#F4F1EA]">
            {PORTFOLIO_DATA.contact.headline.map((line, i) => (
              <span
                key={line}
                className={`block ${i === 1 ? "text-[#EF654A]" : ""}`}
              >
                {line}
              </span>
            ))}
          </h2>

          <p className="text-lg sm:text-xl text-[#92918C] max-w-2xl leading-relaxed">
            {PORTFOLIO_DATA.contact.supporting}
          </p>

          <div className="border-t border-white/12 pt-8 space-y-4">
            {/* Primary & Academic Email Channels */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Personal Contact — Primary */}
              <div className="lg:col-span-7 border border-[#EF654A]/40 bg-[#171717] p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EF654A]">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Personal Contact</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border border-[#EF654A]/40 text-[#EF654A] bg-[#EF654A]/10">
                    Primary
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <a
                    href={personalEmail.url ?? undefined}
                    className="group inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-lg sm:text-2xl font-semibold tracking-tight text-[#F4F1EA] hover:text-[#EF654A] transition-colors break-all"
                  >
                    <span>{personalAddress}</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 text-[#EF654A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("personal", personalAddress)}
                    aria-label="Copy personal email address"
                    className={`shrink-0 inline-flex items-center justify-center gap-2 px-3.5 py-2 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      copiedKey === "personal"
                        ? "border-[#EF654A] bg-[#EF654A]/15 text-[#EF654A]"
                        : "border-white/15 bg-[#121212] text-[#F4F1EA] hover:border-[#EF654A] hover:text-[#EF654A]"
                    }`}
                  >
                    {copiedKey === "personal" ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Academic Contact — Secondary */}
              <div className="lg:col-span-5 border border-white/12 bg-[#161616] p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#92918C]">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Academic Contact</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#92918C]">
                    PES University
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <a
                    href={academicEmail.url ?? undefined}
                    className="group inline-flex items-center gap-2 font-mono text-sm sm:text-base text-[#F4F1EA] hover:text-[#EF654A] transition-colors break-all"
                  >
                    <span>{academicAddress}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 shrink-0 text-[#92918C] group-hover:text-[#EF654A] transition-colors"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("academic", academicAddress)}
                    aria-label="Copy academic email address"
                    className={`shrink-0 inline-flex items-center justify-center gap-2 px-3 py-2 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      copiedKey === "academic"
                        ? "border-[#EF654A] bg-[#EF654A]/15 text-[#EF654A]"
                        : "border-white/15 bg-[#121212] text-[#92918C] hover:border-[#EF654A] hover:text-[#EF654A]"
                    }`}
                  >
                    {copiedKey === "academic" ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Social Profiles & Resume */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {linkedin.url && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn — Connect professionally (opens in a new tab)"
                  className="group border border-white/12 bg-[#161616] p-5 flex items-center justify-between gap-4 hover:border-[#EF654A] transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#92918C] group-hover:text-[#EF654A] transition-colors">
                      <LinkedInIcon className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </div>
                    <p className="text-sm text-[#F4F1EA]">
                      Connect professionally.
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 text-[#92918C] group-hover:text-[#EF654A] transition-colors"
                    aria-hidden="true"
                  />
                </a>
              )}

              {github.url && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub — Explore my repositories and projects (opens in a new tab)"
                  className="group border border-white/12 bg-[#161616] p-5 flex items-center justify-between gap-4 hover:border-[#EF654A] transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#92918C] group-hover:text-[#EF654A] transition-colors">
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </div>
                    <p className="text-sm text-[#F4F1EA]">
                      Explore my repositories and projects.
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 text-[#92918C] group-hover:text-[#EF654A] transition-colors"
                    aria-hidden="true"
                  />
                </a>
              )}

              <div className="sm:col-span-2 lg:col-span-1 border border-white/12 bg-[#161616] p-5 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#92918C]">
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Curriculum Vitae</span>
                  </div>
                  <p
                    className={`text-sm ${
                      PORTFOLIO_DATA.links.resume.url
                        ? "text-[#F4F1EA]"
                        : "text-[#92918C]"
                    }`}
                  >
                    {PORTFOLIO_DATA.links.resume.placeholderNote}
                  </p>
                </div>
                <PlaceholderAction
                  config={PORTFOLIO_DATA.links.resume}
                  icon={<FileText className="w-3.5 h-3.5" aria-hidden="true" />}
                  className="shrink-0"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
