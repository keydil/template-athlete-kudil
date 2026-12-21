"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { ArchiveNewsItem } from "@/data/subpagesData";

const ACCENT_BG: Record<ArchiveNewsItem["accent"], string> = {
  boulder: "bg-[#c98000]",
  lead: "bg-[#008291]",
  speed: "bg-[#e60042]",
  purple: "bg-[#cb94e6]",
};

const ACCENT_TEXT: Record<ArchiveNewsItem["accent"], string> = {
  boulder: "text-[#c98000]",
  lead: "text-[#008291]",
  speed: "text-[#e60042]",
  purple: "text-[#cb94e6]",
};

interface NewsArchiveViewProps {
  bannerTitle: string;
  items: ArchiveNewsItem[];
}

export function NewsArchiveView({ bannerTitle, items }: NewsArchiveViewProps) {
  const [selected, setSelected] = useState<ArchiveNewsItem | null>(null);

  const featured = items[0];
  const topRight = items.slice(1, 5);
  const rest = items.slice(5);

  return (
    <div className="bg-white">
      <SubpageBanner title={bannerTitle} theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container">
          {featured && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-7 mb-10">
              {/* Featured 2x2 Left Card */}
              <article className="lg:col-span-2 lg:row-span-2 group">
                <button
                  type="button"
                  onClick={() => setSelected(featured)}
                  className="w-full text-left flex flex-col h-full cursor-pointer"
                >
                  <div className={`relative w-full aspect-video ${ACCENT_BG[featured.accent]}`}>
                    <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                      <img
                        src={featured.image}
                        alt={featured.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </figure>
                  </div>
                  <div className="mt-4 flex flex-col gap-3 flex-1">
                    <span
                      className={`text-[13px] font-bold uppercase tracking-[0.1em] ${
                        ACCENT_TEXT[featured.accent]
                      }`}
                    >
                      {featured.category}
                    </span>
                    <h2 className="text-[24px] lg:text-[32px] font-bold leading-[118%] text-[#031126] group-hover:text-[#008291] transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-[16px] leading-[155%] text-[#4d5b6d]">
                      {featured.excerpt}
                    </p>
                    <div className="mt-auto pt-2 flex flex-col gap-2.5">
                      <time className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#7e7e7e]">
                        {featured.date}
                      </time>
                      <span className={`wc-slant-bar ${ACCENT_BG[featured.accent]}`} />
                    </div>
                  </div>
                </button>
              </article>

              {/* Top-Right 2x2 Subgrid */}
              {topRight.map((item) => (
                <article key={item.id} className="group">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="w-full text-left flex flex-col h-full cursor-pointer"
                  >
                    <div className={`relative w-full aspect-video ${ACCENT_BG[item.accent]}`}>
                      <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </figure>
                    </div>
                    <div className="mt-3 flex flex-col gap-2 flex-1">
                      <span
                        className={`text-[12px] font-bold uppercase tracking-[0.1em] ${
                          ACCENT_TEXT[item.accent]
                        }`}
                      >
                        {item.category}
                      </span>
                      <h3 className="text-[17px] font-bold leading-[125%] text-[#031126] group-hover:text-[#008291] transition-colors line-clamp-3">
                        {item.title}
                      </h3>
                      <div className="mt-auto pt-1 flex flex-col gap-2">
                        <time className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#7e7e7e]">
                          {item.date}
                        </time>
                        <span
                          className={`block h-[3px] w-10 -skew-x-[45deg] ${ACCENT_BG[item.accent]}`}
                        />
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}

          {/* Remaining 4-Column Archive Rows */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {rest.map((item) => (
                <article key={item.id} className="group">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="w-full text-left flex flex-col h-full cursor-pointer"
                  >
                    <div className={`relative w-full aspect-video ${ACCENT_BG[item.accent]}`}>
                      <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </figure>
                    </div>
                    <div className="mt-3 flex flex-col gap-2 flex-1">
                      <span
                        className={`text-[12px] font-bold uppercase tracking-[0.1em] ${
                          ACCENT_TEXT[item.accent]
                        }`}
                      >
                        {item.category}
                      </span>
                      <h3 className="text-[17px] font-bold leading-[125%] text-[#031126] group-hover:text-[#008291] transition-colors line-clamp-3">
                        {item.title}
                      </h3>
                      <div className="mt-auto pt-1 flex flex-col gap-2">
                        <time className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#7e7e7e]">
                          {item.date}
                        </time>
                        <span
                          className={`block h-[3px] w-10 -skew-x-[45deg] ${ACCENT_BG[item.accent]}`}
                        />
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <PartnersSection />

      {/* Article Reader Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <article
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-[#071834]">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/65 text-white hover:bg-white hover:text-[#031126] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 lg:p-8">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                <span className={ACCENT_TEXT[selected.accent]}>{selected.category}</span>
                <span className="text-[#c7d3e0]">|</span>
                <time className="text-[#7e7e7e]">{selected.date}</time>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-[#031126] mt-2 leading-tight">
                {selected.title}
              </h2>
              <div className="mt-5 flex flex-col gap-4 text-[16px] leading-[170%] text-[#2a3746]">
                {selected.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
