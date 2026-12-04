import { Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="bg-[#101010] py-10 sm:py-12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F1EA]">
            <span className="text-[#EF654A] font-bold">
              {PORTFOLIO_DATA.identity.monogram}
            </span>
            <span>{PORTFOLIO_DATA.identity.name}</span>
          </div>
          <p className="font-mono text-[11px] text-[#92918C]">
            {PORTFOLIO_DATA.identity.location} · {PORTFOLIO_DATA.identity.coordinates}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:gap-6 font-mono text-xs uppercase tracking-[0.16em] text-[#92918C]">
          <div className="flex items-center gap-3 pr-2 border-r border-white/12">
            {PORTFOLIO_DATA.links.github.url && (
              <a
                href={PORTFOLIO_DATA.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                title="GitHub"
                className="inline-flex items-center justify-center p-1.5 text-[#92918C] hover:text-[#EF654A] transition-colors"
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
                className="inline-flex items-center justify-center p-1.5 text-[#92918C] hover:text-[#EF654A] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            )}
            {PORTFOLIO_DATA.links.email.url && (
              <a
                href={PORTFOLIO_DATA.links.email.url}
                aria-label={`Send email to ${PORTFOLIO_DATA.links.email.displayValue ?? PORTFOLIO_DATA.links.email.label}`}
                title={PORTFOLIO_DATA.links.email.displayValue ?? PORTFOLIO_DATA.links.email.label}
                className="inline-flex items-center justify-center p-1.5 text-[#92918C] hover:text-[#EF654A] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
          <a href="#hero" className="hover:text-[#EF654A] transition-colors">
            Top ↑
          </a>
          <a href="#projects" className="hover:text-[#F4F1EA] transition-colors">
            Projects
          </a>
          <a href="#research" className="hover:text-[#F4F1EA] transition-colors">
            Research
          </a>
          {PORTFOLIO_DATA.links.resume.url && (
            <a
              href={PORTFOLIO_DATA.links.resume.url}
              download={PORTFOLIO_DATA.links.resume.downloadFilename}
              className="hover:text-[#EF654A] transition-colors"
            >
              Resume
            </a>
          )}
          <span className="text-white/30">
            © 2026 {PORTFOLIO_DATA.identity.shortName}
          </span>
        </div>
      </div>
    </footer>
  );
}
