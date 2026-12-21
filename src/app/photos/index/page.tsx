"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { ArchivePhotoAlbum, PHOTO_ALBUMS_ARCHIVE } from "@/data/subpagesData";

export default function PhotoGalleriesPage() {
  const [visibleCount, setVisibleCount] = useState(8);
  const [selected, setSelected] = useState<ArchivePhotoAlbum | null>(null);

  const visibleAlbums = PHOTO_ALBUMS_ARCHIVE.slice(0, visibleCount);
  const hasMore = visibleCount < PHOTO_ALBUMS_ARCHIVE.length;

  return (
    <div className="bg-white">
      <SubpageBanner title="PHOTO GALLERIES" theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container">
          {/* 4-Column Staggered Vertical Portrait Grid (Columns 2 & 4 offset downward) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start">
            {visibleAlbums.map((album, idx) => {
              const isStaggeredColumn = idx % 4 === 1 || idx % 4 === 3;
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => setSelected(album)}
                  className={[
                    "group relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-[#071834] text-left shadow-md hover:shadow-xl transition-all cursor-pointer",
                    isStaggeredColumn ? "lg:mt-14" : "",
                  ].join(" ")}
                >
                  <img
                    src={album.image}
                    alt={album.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/95 via-black/55 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-2">
                    <h2 className="text-white text-[18px] lg:text-[20px] font-bold leading-[125%] line-clamp-3">
                      {album.title}
                    </h2>
                    <time className="text-white/80 text-[12px] font-bold uppercase tracking-[0.1em]">
                      {album.date}
                    </time>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="mt-16 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount(PHOTO_ALBUMS_ARCHIVE.length)}
                className="px-8 py-3 rounded border-2 border-[#071834] text-[#071834] font-bold uppercase text-[15px] tracking-[0.06em] hover:bg-[#071834] hover:text-white transition-colors cursor-pointer"
              >
                Load more
              </button>
            </div>
          )}

          {/* Editorial Copyright / Licensing Notice */}
          <p className="mt-12 max-w-3xl mx-auto text-center italic text-[14px] leading-relaxed text-[#5c6877]">
            All images published in the World Climbing Photo Galleries are strictly for editorial
            use only and remain the intellectual property of World Climbing and its accredited
            photographers. For commercial licensing or high-resolution press requests, please
            contact{" "}
            <a
              href="mailto:media@worldclimbing.com"
              className="text-[#00b16a] underline hover:text-[#008291]"
            >
              media@worldclimbing.com
            </a>
            .
          </p>
        </div>
      </section>

      <PartnersSection />

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#071834] rounded-lg overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-5 flex items-center justify-between text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#5fd2ed]">
                  {selected.date} · {selected.location}
                </p>
                <h3 className="font-bold text-lg mt-0.5">{selected.title}</h3>
                <p className="text-sm text-white/70">{selected.photoCount}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#031126] flex items-center justify-center transition-colors cursor-pointer"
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
