import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { FOOTER_COLUMNS, FOOTER_LEGAL_LINKS, SITE_META } from "@/data/siteContent";

const SOCIAL_LINKS = [
  { name: "Facebook", label: "f" },
  { name: "Instagram", label: "IG" },
  { name: "LinkedIn", label: "in" },
  { name: "Threads", label: "@" },
  { name: "TikTok", label: "TT" },
  { name: "Weibo", label: "WB" },
  { name: "X", label: "X" },
  { name: "YouTube", label: "YT" },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-[#071834] text-white py-[40px] overflow-hidden"
    >
      {/* Subtle dotted & curved brand pattern background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="wc-footer-dots" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1.5" fill="#ffffff" />
            <circle cx="32" cy="24" r="1" fill="#5fd2ed" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wc-footer-dots)" />
        <circle cx="92%" cy="15%" r="260" fill="none" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="8%" cy="85%" r="220" fill="none" stroke="#cb94e6" strokeWidth="1.2" />
      </svg>

      <div className="wc-container relative z-10">
        {/* Row 1: Brand Logo + 8 Circular Outlined Social Icons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link href="/" aria-label="Back to homepage">
            <BrandMark size="footer" />
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href="#social-media"
                aria-label={soc.name}
                className="w-[34px] h-[34px] rounded-full border border-white/70 flex items-center justify-center text-[11px] font-bold tracking-tight text-white opacity-60 hover:opacity-100 hover:text-[#5fd2ed] hover:border-[#5fd2ed] transition-all"
              >
                {soc.label}
              </a>
            ))}
          </div>
        </div>

        {/* Horizontal Divider */}
        <hr className="h-px my-7 bg-[#e6e6e6]/30 border-0" />

        {/* Row 2: 7-Column Centered Sitemap */}
        <div className="flex flex-col lg:flex-row lg:flex-nowrap items-center lg:items-start justify-center gap-7 lg:gap-5 xl:gap-7 text-center">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col items-center gap-2.5 min-w-0">
              {col.href ? (
                <Link
                  href={col.href}
                  className="text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.02em] text-[#e0dcc7] hover:text-[#5fd2ed] transition-colors whitespace-nowrap"
                >
                  {col.title}
                </Link>
              ) : (
                <h3 className="text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.02em] text-[#e0dcc7] whitespace-nowrap">
                  {col.title}
                </h3>
              )}

              {col.links && (
                <ul className="flex flex-col items-center gap-1.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] xl:text-[15px] font-medium uppercase tracking-[0.02em] text-white/90 hover:text-[#5fd2ed] transition-colors whitespace-nowrap"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Row 3: 3 Monochrome Institutional Recognition Badges */}
        <div className="my-10 flex flex-wrap items-center justify-center gap-4">
          <div className="w-[228px] h-[54px] border border-white/20 rounded flex items-center justify-center gap-2.5 px-3 text-white/85">
            <svg viewBox="0 0 46 22" className="w-10 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="8" r="6" />
              <circle cx="23" cy="8" r="6" />
              <circle cx="37" cy="8" r="6" />
              <circle cx="16" cy="14" r="6" />
              <circle cx="30" cy="14" r="6" />
            </svg>
            <span className="text-[9px] font-bold uppercase leading-tight tracking-wider text-left">
              Sport in the Olympic Programme
            </span>
          </div>

          <div className="w-[228px] h-[54px] border border-white/20 rounded flex items-center justify-center px-3 text-white/85">
            <span className="text-[20px] font-extrabold tracking-[0.22em]">ASOIF</span>
          </div>

          <div className="w-[228px] h-[54px] border border-white/20 rounded flex flex-col items-center justify-center px-3 text-white/85">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em]">
              THE WORLD GAMES
            </span>
            <span className="text-[9px] tracking-[0.22em] opacity-70">IWGA MEMBER</span>
          </div>
        </div>

        {/* Row 4: Legal Navigation in Beige */}
        <nav
          aria-label="Legal navigation"
          className="flex flex-wrap items-center justify-center gap-6 lg:gap-16 mb-8"
        >
          {FOOTER_LEGAL_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[16px] lg:text-[19px] font-bold uppercase tracking-[0.04em] text-[#e0dcc7] hover:text-[#5fd2ed] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Copyright Bar */}
        <hr className="h-px my-6 bg-[#e6e6e6]/25 border-0" />
        <p className="text-center text-[14px] lg:text-[16px] text-white/40">
          {SITE_META.copyright}
        </p>
      </div>
    </footer>
  );
}
