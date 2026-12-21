"use client";

import React, { useState } from "react";
import { Play, X } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { ArchiveVideoItem, VIDEOS_ARCHIVE } from "@/data/subpagesData";

export default function VideosArchivePage() {
  const [activeVideo, setActiveVideo] = useState<ArchiveVideoItem | null>(null);
  const [page, setPage] = useState(1);

  const featured = VIDEOS_ARCHIVE[0];
  const topRightFour = VIDEOS_ARCHIVE.slice(1, 5);
  const remaining = VIDEOS_ARCHIVE.slice(5);

  return (
    <div className="bg-white">
      <SubpageBanner title="VIDEOS" theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container">
          {/* Top 4-Column Asymmetric Bento Block: 2x2 Featured Left + 2x2 Right */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-7 mb-10">
            {/* Featured 2-col x 2-row card */}
            <article className="lg:col-span-2 lg:row-span-2 group">
              <button
                type="button"
                onClick={() => setActiveVideo(featured)}
                className="w-full text-left flex flex-col h-full cursor-pointer"
              >
                <div className="relative w-full aspect-video bg-[#ff017e]">
                  <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </figure>
                  {/* Circular Play Badge bottom-left */}
                  <span className="absolute bottom-5 left-5 w-12 h-12 rounded-full bg-[#071834]/85 border-2 border-white text-white flex items-center justify-center group-hover:bg-[#ff017e] group-hover:border-[#ff017e] transition-colors">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded bg-[#071834]/80 text-white text-xs font-bold">
                    {featured.duration}
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-3 flex-1">
                  <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#ff017e]">
                    {featured.category}
                  </span>
                  <h2 className="text-[24px] lg:text-[32px] font-bold leading-[118%] text-[#031126] group-hover:text-[#008291] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-[16px] leading-[155%] text-[#4d5b6d]">
                    {featured.summary}
                  </p>
                  <div className="mt-auto pt-2 flex flex-col gap-2.5">
                    <time className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#7e7e7e]">
                      {featured.date}
                    </time>
                    <span className="wc-slant-bar bg-[#ff017e]" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </article>

            {/* Right 2x2 Subgrid */}
            {topRightFour.map((vid) => (
              <article key={vid.id} className="group">
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="w-full text-left flex flex-col h-full cursor-pointer"
                >
                  <div className="relative w-full aspect-video bg-[#ff017e]">
                    <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                      <img
                        src={vid.image}
                        alt={vid.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </figure>
                    <span className="absolute bottom-3.5 left-3.5 w-9 h-9 rounded-full bg-[#071834]/85 border border-white text-white flex items-center justify-center group-hover:bg-[#ff017e] group-hover:border-[#ff017e] transition-colors">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>

                  <div className="mt-3 flex flex-col gap-2 flex-1">
                    <h3 className="text-[17px] font-bold leading-[128%] text-[#031126] group-hover:text-[#008291] transition-colors line-clamp-3">
                      {vid.title}
                    </h3>
                    <div className="mt-auto pt-1 flex flex-col gap-2">
                      <time className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#7e7e7e]">
                        {vid.date}
                      </time>
                      <span className="block h-[3px] w-10 -skew-x-[45deg] bg-[#ff017e]" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>

          {/* Standard 4-Column Archive Rows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {remaining.map((vid) => (
              <article key={vid.id} className="group">
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="w-full text-left flex flex-col h-full cursor-pointer"
                >
                  <div className="relative w-full aspect-video bg-[#ff017e]">
                    <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                      <img
                        src={vid.image}
                        alt={vid.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </figure>
                    <span className="absolute bottom-3.5 left-3.5 w-9 h-9 rounded-full bg-[#071834]/85 border border-white text-white flex items-center justify-center group-hover:bg-[#ff017e] group-hover:border-[#ff017e] transition-colors">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>

                  <div className="mt-3 flex flex-col gap-2 flex-1">
                    <h3 className="text-[17px] font-bold leading-[128%] text-[#031126] group-hover:text-[#008291] transition-colors line-clamp-3">
                      {vid.title}
                    </h3>
                    <div className="mt-auto pt-1 flex flex-col gap-2">
                      <time className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#7e7e7e]">
                        {vid.date}
                      </time>
                      <span className="block h-[3px] w-10 -skew-x-[45deg] bg-[#ff017e]" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>

          {/* Pagination Link */}
          <div className="mt-12 flex items-center justify-center gap-6">
            {page > 1 && (
              <button
                type="button"
                onClick={() => setPage((p) => p - 1)}
                className="text-[16px] font-bold uppercase tracking-wider text-[#00b16a] hover:underline cursor-pointer"
              >
                &larr; previous
              </button>
            )}
            <span className="text-sm font-semibold text-[#7e7e7e]">Page {page} of 2</span>
            {page < 2 && (
              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                className="text-[16px] font-bold uppercase tracking-wider text-[#00b16a] hover:underline cursor-pointer"
              >
                next &rarr;
              </button>
            )}
          </div>
        </div>
      </section>

      <PartnersSection />

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#071834] rounded-lg overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <img
                src={activeVideo.image}
                alt={activeVideo.title}
                className="w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#ff017e] text-white flex items-center justify-center mb-4 shadow-lg">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5fd2ed]">
                  {activeVideo.category} · {activeVideo.duration}
                </span>
                <h3 className="text-xl lg:text-2xl font-bold mt-2 max-w-xl">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-white/75 mt-2 max-w-lg">{activeVideo.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-white hover:text-[#031126] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
