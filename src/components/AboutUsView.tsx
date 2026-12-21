"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, FileText } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { HISTORY_TIMELINE } from "@/data/subpagesData";

const ABOUT_NAV = [
  { label: "ABOUT", href: "/ifsc/index" },
  { label: "STRUCTURE", href: "/structure/index" },
  { label: "EXECUTIVE BOARD", href: "/executive-board/index" },
  { label: "GENERAL ASSEMBLY", href: "/general-assembly/26-trn/index" },
  { label: "NATIONAL FEDERATIONS", href: "/national-federations/index" },
  { label: "COMMISSIONS", href: "/commissions/index" },
  { label: "STAFF", href: "/staff/index" },
  { label: "SITE INDEX", href: "/ifsc/inside-world-climbing" },
];

interface AboutUsViewProps {
  bannerTitle: string;
  leadHeading: string;
  leadBody: string;
  bullets: string[];
  documents: { label: string; meta: string }[];
  showHistoryAccordion?: boolean;
}

export function AboutUsView({
  bannerTitle,
  leadHeading,
  leadBody,
  bullets,
  documents,
  showHistoryAccordion = true,
}: AboutUsViewProps) {
  const pathname = usePathname();
  const [openYear, setOpenYear] = useState<string | null>("2025");

  return (
    <div className="bg-white">
      <SubpageBanner title={bannerTitle} theme="rankings" />

      {/* Sub-navigation bar across all About Us pages */}
      <div className="border-b border-[#e4eaf1] bg-[#f7f9fc]">
        <div className="wc-container py-3.5 overflow-x-auto no-scrollbar">
          <nav aria-label="About World Climbing" className="flex items-center gap-6 whitespace-nowrap">
            {ABOUT_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "text-[13px] lg:text-[14px] font-bold uppercase tracking-[0.06em] pb-1 transition-colors",
                    active
                      ? "text-[#031126] border-b-2 border-[#00b16a]"
                      : "text-[#657488] hover:text-[#031126]",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main 68% Left / 28% Right Split */}
      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1280px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 items-start">
            {/* Left Column: Mission Prose, Goals, Documents */}
            <div>
              <h2 className="text-[28px] lg:text-[36px] font-bold text-[#031126] leading-tight">
                {leadHeading}
              </h2>
              <p className="mt-5 text-[17px] lg:text-[18px] leading-[175%] text-[#2a3746]">
                {leadBody}
              </p>

              <ul className="mt-7 flex flex-col gap-3 text-[16px] leading-[165%] text-[#2a3746] list-disc pl-5 marker:text-[#00b16a]">
                {bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>

              {/* Official Documents Block */}
              <div className="mt-12">
                <h3 className="text-[22px] font-bold uppercase tracking-[0.04em] text-[#031126] pb-2 border-b border-[#d7e1ec]">
                  Documents
                </h3>
                <ul className="mt-4 divide-y divide-[#edf1f7]">
                  {documents.map((doc) => (
                    <li key={doc.label} className="py-3.5 flex items-center justify-between gap-4">
                      <a
                        href="#documents"
                        className="inline-flex items-center gap-3 text-[16px] font-semibold text-[#00b16a] underline underline-offset-4 hover:text-[#008291]"
                      >
                        <FileText className="w-5 h-5 shrink-0" />
                        <span>{doc.label}</span>
                      </a>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#7e7e7e] shrink-0">
                        {doc.meta}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Emerald-Green History Accordion (2025 -> 1980) */}
            {showHistoryAccordion && (
              <aside className="bg-[#fafbfd] rounded-lg border border-[#e4eaf1] p-6">
                <h3 className="text-[18px] font-bold uppercase tracking-[0.06em] text-[#031126] mb-4">
                  HISTORY TIMELINE
                </h3>
                <div className="divide-y divide-[#e4eaf1]">
                  {HISTORY_TIMELINE.map((item) => {
                    const isOpen = openYear === item.year;
                    return (
                      <div key={item.year} className="py-2.5">
                        <button
                          type="button"
                          onClick={() => setOpenYear(isOpen ? null : item.year)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between text-left py-1 cursor-pointer group"
                        >
                          <span className="text-[19px] font-bold text-[#00b16a] group-hover:text-[#008291]">
                            {item.year}
                          </span>
                          <ChevronRight
                            className={`w-5 h-5 text-[#00b16a] transition-transform ${
                              isOpen ? "rotate-90" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2 pb-2 text-[14px] leading-relaxed text-[#2a3746]">
                            {item.text}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
