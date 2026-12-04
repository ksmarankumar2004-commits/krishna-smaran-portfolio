"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PlaceholderAction } from "./PlaceholderAction";

const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Expertise", href: "#expertise", id: "expertise" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Research", href: "#research", id: "research" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "bg-[#101010]/90 backdrop-blur-md border-b border-white/12"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4"
        >
          {/* Left Monogram */}
          <a
            href="#hero"
            className="group flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase text-[#F4F1EA]"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 border border-white/20 bg-[#171717] text-[#EF654A] font-bold group-hover:border-[#EF654A] transition-colors">
              {PORTFOLIO_DATA.identity.monogram}
            </span>
            <span className="hidden sm:inline font-medium tracking-[0.16em]">
              {PORTFOLIO_DATA.identity.shortName}
            </span>
          </a>

          {/* Center Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`relative px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                      isActive
                        ? "text-[#F4F1EA]"
                        : "text-[#92918C] hover:text-[#F4F1EA]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-[#EF654A]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            {PORTFOLIO_DATA.links.github.url && (
              <a
                href={PORTFOLIO_DATA.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                title="GitHub"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#171717] text-[#92918C] hover:border-[#EF654A] hover:text-[#EF654A] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            )}
            {PORTFOLIO_DATA.links.linkedin.url && (
              <a
                href={PORTFOLIO_DATA.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                title="LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#171717] text-[#92918C] hover:border-[#EF654A] hover:text-[#EF654A] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            )}
            <PlaceholderAction
              config={PORTFOLIO_DATA.links.resume}
              variant="secondary"
              icon={<FileText className="w-3.5 h-3.5" aria-hidden="true" />}
              className="px-3.5 py-2 text-[11px]"
            />
            <a
              href="#contact"
              className="px-4 py-2 bg-[#F4F1EA] text-[#101010] font-mono text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-[#EF654A] transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center gap-2 px-3 py-2 border border-white/15 bg-[#171717] font-mono text-xs uppercase tracking-[0.16em] text-[#F4F1EA]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </nav>
      </header>

      {/* Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-[#101010] pt-24 pb-8 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <ul className="space-y-2 border-t border-white/12 pt-6">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id} className="border-b border-white/12">
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[#F4F1EA] hover:text-[#EF654A] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#92918C]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-4 pt-8">
              <div className="flex flex-wrap gap-3">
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
              <p className="font-mono text-xs text-[#92918C] uppercase tracking-[0.16em]">
                {PORTFOLIO_DATA.identity.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
