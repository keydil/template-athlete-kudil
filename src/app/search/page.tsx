"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  CALENDAR_ARCHIVE,
  NEWS_ARCHIVE,
  PHOTO_ALBUMS_ARCHIVE,
  RANKINGS_DATA,
  VIDEOS_ARCHIVE,
} from "@/data/subpagesData";

type SearchFilter = "ALL" | "NEWS" | "VIDEOS" | "CALENDAR" | "ATHLETES" | "PHOTOS";

interface SearchResultItem {
  type: Exclude<SearchFilter, "ALL">;
  title: string;
  meta: string;
  href: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("ALL");

  const allItems = useMemo<SearchResultItem[]>(() => {
    const list: SearchResultItem[] = [];
    NEWS_ARCHIVE.forEach((n) =>
      list.push({ type: "NEWS", title: n.title, meta: `${n.category} · ${n.date}`, href: "/news/index" })
    );
    VIDEOS_ARCHIVE.forEach((v) =>
      list.push({ type: "VIDEOS", title: v.title, meta: `${v.category} · ${v.duration} · ${v.date}`, href: "/videos/index" })
    );
    CALENDAR_ARCHIVE.forEach((c) =>
      list.push({
        type: "CALENDAR",
        title: c.title,
        meta: `${c.days} ${c.monthYear} · ${c.discipline} · ${c.location}`,
        href: "/calendar/index",
      })
    );
    PHOTO_ALBUMS_ARCHIVE.forEach((p) =>
      list.push({
        type: "PHOTOS",
        title: p.title,
        meta: `${p.date} · ${p.photoCount} · ${p.location}`,
        href: "/photos/index",
      })
    );
    (["boulder", "lead", "speed"] as const).forEach((d) => {
      (["women", "men"] as const).forEach((g) => {
        RANKINGS_DATA[d][g].slice(0, 5).forEach((a) =>
          list.push({
            type: "ATHLETES",
            title: `${a.firstName} ${a.lastName} (${a.noc})`,
            meta: `#${a.rank} ${g.toUpperCase()} ${d.toUpperCase()} · ${a.points.toLocaleString("en-US")} pts`,
            href: `/rankings/world?discipline=${d}&gender=${g}`,
          })
        );
      });
    });
    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (filter !== "ALL" && item.type !== filter) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q);
    });
  }, [allItems, query, filter]);

  return (
    <div className="bg-white">
      <SubpageBanner title="SEARCH" theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1040px]">
          {/* Search Input Bar */}
          <div className="relative flex items-center border-2 border-[#071834] rounded-lg px-4 py-3 bg-white shadow-sm">
            <Search className="w-6 h-6 text-[#071834] shrink-0 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search World Climbing news, athletes, videos, calendar events..."
              className="w-full text-[17px] text-[#031126] placeholder:text-[#7e7e7e] focus:outline-none"
            />
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#d7e1ec] pb-4">
            {(["ALL", "NEWS", "VIDEOS", "CALENDAR", "ATHLETES", "PHOTOS"] as SearchFilter[]).map(
              (tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={[
                      "px-4 py-1.5 rounded text-[13px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                      active
                        ? "bg-[#071834] text-white"
                        : "bg-[#f3f6f9] text-[#2a3746] hover:bg-[#d7e1ec]",
                    ].join(" ")}
                  >
                    {tab}
                  </button>
                );
              }
            )}
            <span className="ml-auto text-sm font-semibold text-[#7e7e7e]">
              {results.length} results
            </span>
          </div>

          {/* Results List */}
          <div className="mt-6 divide-y divide-[#edf1f7]">
            {results.slice(0, 24).map((item, idx) => (
              <Link
                key={`${item.type}-${idx}`}
                href={item.href}
                className="block py-4 px-3 -mx-3 rounded hover:bg-[#f7f9fc] transition-colors group"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9563ad]">
                  {item.type}
                </span>
                <h2 className="text-[18px] lg:text-[20px] font-bold text-[#031126] group-hover:text-[#00b16a] transition-colors mt-0.5">
                  {item.title}
                </h2>
                <p className="text-[13px] text-[#657488] mt-1">{item.meta}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
