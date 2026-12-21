"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { VIDEOS_DATA, VideoItem } from "@/data/siteContent";
import { SkewedButton } from "./SkewedButton";

export function VideosSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section id="videos" className="relative py-10 lg:py-12 overflow-x-clip">
      {/* Clipped Dark Navy Top Backdrop with Geometric Watermark Pattern */}
      <div
        className="absolute top-0 left-0 right-0 h-[310px] lg:h-[340px] bg-[#071834] wc-hero-clip pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="wc-video-watermark" width="180" height="180" patternUnits="userSpaceOnUse">
              <circle cx="90" cy="90" r="64" fill="none" stroke="#ffffff" strokeWidth="1.5" />
              <path d="M20 40 L70 15 L110 55 L60 80 Z" fill="none" stroke="#5fd2ed" strokeWidth="1" />
              <path d="M125 110 L165 95 L175 145 L130 160 Z" fill="none" stroke="#cb94e6" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#wc-video-watermark)" />
        </svg>
      </div>

      {/* Section Header */}
      <div className="wc-container relative z-10">
        <div className="flex flex-wrap items-center gap-5 lg:gap-8 mb-8 lg:mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-white">
            VIDEOS
          </h2>
          <SkewedButton href="/videos/index">ALL VIDEOS</SkewedButton>
        </div>

        {/* Right-Bleed Carousel Container */}
        <div className="relative wc-overflow-right">
          {/* Previous Arrow */}
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous videos"
            className="hidden lg:flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#031126] opacity-80 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canScrollRight}
            aria-label="Next videos"
            className="hidden lg:flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#031126] opacity-80 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Horizontal Track (extends past right container edge) */}
          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pr-12 lg:pr-24 -mr-4 md:-mr-6 lg:-mr-12"
          >
            {VIDEOS_DATA.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group relative shrink-0 snap-start w-[260px] sm:w-[290px] lg:w-[314px] xl:w-[344px] aspect-[10/16] rounded-lg overflow-hidden bg-[#031126] text-left cursor-pointer"
              >
                <img
                  src={video.image}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Bottom 55% dark gradient overlay */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black/95 via-black/60 to-transparent"
                  aria-hidden="true"
                />

                {/* Duration badge top-left */}
                <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#071834]/80 text-white text-[12px] font-semibold tracking-wider rounded">
                  {video.duration}
                </span>

                {/* Bottom metadata + Play button */}
                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 pr-20 flex flex-col gap-2.5">
                  <h3 className="text-white text-[18px] lg:text-[21px] font-medium leading-[135%] line-clamp-3">
                    {video.title}
                  </h3>
                  <time className="text-white/80 text-[12px] lg:text-[13px] font-bold uppercase tracking-[0.1em]">
                    {video.date}
                  </time>
                </div>

                {/* Circular White-Stroke Play Icon anchored bottom-right */}
                <span className="absolute bottom-6 right-5 w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white bg-black/25 group-hover:bg-[#cb94e6] group-hover:border-[#cb94e6] group-hover:text-[#031126] transition-colors">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Video Preview Modal */}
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
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#cb94e6] text-[#031126] flex items-center justify-center mb-4 shadow-lg">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5fd2ed]">
                  {activeVideo.category} · {activeVideo.duration}
                </span>
                <h3 className="text-xl lg:text-2xl font-bold mt-2 max-w-xl">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-white/70 mt-2">
                  Video player preview — swap in your YouTube or MP4 embed here later.
                </p>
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
    </section>
  );
}
