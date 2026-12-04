"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, Download } from "lucide-react";
import type { LinkConfig } from "@/data/portfolio";

interface PlaceholderActionProps {
  config: LinkConfig;
  variant?: "primary" | "secondary" | "inline";
  icon?: React.ReactNode;
  className?: string;
}

/**
 * Renders either a real external/mailto link when `config.url` is configured,
 * or a transparent, accessible placeholder button that reveals a brief status
 * note instead of navigating to a broken URL.
 */
export function PlaceholderAction({
  config,
  variant = "secondary",
  icon,
  className = "",
}: PlaceholderActionProps) {
  const [showNote, setShowNote] = useState(false);

  const baseStyles =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#EF654A] text-[#101010] font-mono text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#f37c64] transition-colors"
      : variant === "inline"
      ? "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F1EA] hover:text-[#EF654A] transition-colors"
      : "inline-flex items-center justify-center gap-2.5 px-4 py-2.5 border border-white/15 bg-[#171717] text-[#F4F1EA] font-mono text-xs uppercase tracking-[0.14em] hover:border-[#EF654A] hover:text-[#EF654A] transition-colors";

  if (config.url) {
    const isExternal = config.url.startsWith("http");
    const isDownload = Boolean(config.downloadFilename);
    return (
      <a
        href={config.url}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        download={config.downloadFilename}
        className={`${baseStyles} ${className}`}
      >
        {icon}
        <span>{config.label}</span>
        {isDownload ? (
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </a>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={() => {
          setShowNote((prev) => !prev);
        }}
        title={config.placeholderNote}
        aria-expanded={showNote}
        className={`${baseStyles} cursor-pointer opacity-85 hover:opacity-100 ${className}`}
      >
        {icon}
        <span>{config.label}</span>
        <span className="text-[10px] px-1.5 py-0.5 border border-current/25 text-current/80">
          SOON
        </span>
      </button>

      {showNote && (
        <div
          role="status"
          className="mt-2 flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border border-white/15 text-[11px] font-mono text-[#A4C8E8]"
        >
          <Clock className="w-3 h-3 shrink-0 text-[#EF654A]" aria-hidden="true" />
          <span>{config.placeholderNote}</span>
        </div>
      )}
    </div>
  );
}
