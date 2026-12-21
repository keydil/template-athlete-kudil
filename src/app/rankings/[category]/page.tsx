"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { MapPin } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { FlagBadge } from "@/components/FlagBadge";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { CALENDAR_EVENTS } from "@/data/siteContent";
import { RANKINGS_DATA, TEAM_RANKINGS } from "@/data/subpagesData";

const SUB_TABS = [
  { slug: "world", label: "WORLD", title: "WORLD RANKINGS" },
  { slug: "series", label: "SERIES", title: "WORLD SERIES RANKINGS" },
  { slug: "team", label: "TEAM", title: "NATIONAL TEAM RANKINGS" },
];

const MEDAL_COLOR: Record<number, string> = {
  1: "text-[#c88d00]",
  2: "text-[#6e7b8b]",
  3: "text-[#b06233]",
};

function RankingsContent() {
  const params = useParams<{ category?: string }>();
  const searchParams = useSearchParams();
  const category = (params?.category || "world").toLowerCase();

  const initialDiscipline = (searchParams.get("discipline") || "boulder") as
    | "boulder"
    | "lead"
    | "speed";
  const initialGender = (searchParams.get("gender") || "women") as "women" | "men";

  const [discipline, setDiscipline] = useState<"boulder" | "lead" | "speed">(
    ["boulder", "lead", "speed"].includes(initialDiscipline) ? initialDiscipline : "boulder"
  );
  const [gender, setGender] = useState<"women" | "men">(
    initialGender === "men" ? "men" : "women"
  );

  const activeTabInfo = SUB_TABS.find((t) => t.slug === category) || SUB_TABS[0];

  const rows = useMemo(() => {
    const base = RANKINGS_DATA[discipline][gender];
    if (category === "series") {
      // Slight point scaling to distinguish World Series standings cleanly
      return base.map((entry, idx) => ({
        ...entry,
        points: Math.round(entry.points * (0.82 - idx * 0.008)),
      }));
    }
    return base;
  }, [discipline, gender, category]);

  return (
    <div className="bg-white">
      {/* Tall olive-taupe left-aligned banner */}
      <SubpageBanner
        title={activeTabInfo.title}
        theme="rankings"
        variant="tall-slanted"
      />

      {/* Signature Angled Dark-Grey Sub-Nav Bar (~60% width from left) */}
      <div className="-mt-6 relative z-20 mb-8">
        <div className="w-[88%] sm:w-[70%] lg:w-[58%] bg-[#323842] text-white py-3.5 pl-4 md:pl-8 lg:pl-16 pr-12 [clip-path:polygon(0_0,100%_0,94%_100%,0_100%)] shadow-md">
          <nav aria-label="Ranking categories" className="flex items-center gap-8 lg:gap-12">
            {SUB_TABS.map((tab) => {
              const active = tab.slug === activeTabInfo.slug;
              return (
                <Link
                  key={tab.slug}
                  href={`/rankings/${tab.slug}`}
                  className={[
                    "relative pb-1 text-[15px] lg:text-[18px] font-bold uppercase tracking-[0.08em] transition-colors",
                    active ? "text-white" : "text-white/65 hover:text-[#5fd2ed]",
                  ].join(" ")}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-1 h-[3px] bg-white" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main 2-Column Layout: Leaderboard (~72%) + Upcoming Events Sidebar (~28%) */}
      <section className="py-6 lg:py-10">
        <div className="wc-container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_370px] gap-8 xl:gap-10 items-start">
            {/* Left Column: Filters + Leaderboard Table */}
            <div>
              {category !== "team" && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d7e1ec] pb-4 mb-6">
                  {/* Discipline Underline Tabs */}
                  <div className="flex items-center gap-6 lg:gap-8">
                    {(["boulder", "lead", "speed"] as const).map((disc) => {
                      const active = discipline === disc;
                      return (
                        <button
                          key={disc}
                          type="button"
                          onClick={() => setDiscipline(disc)}
                          className={[
                            "relative pb-2 text-[16px] lg:text-[18px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                            active
                              ? "text-[#031126]"
                              : "text-[#7e7e7e] hover:text-[#031126]",
                          ].join(" ")}
                        >
                          {disc}
                          {active && (
                            <span className="absolute left-0 right-0 -bottom-[17px] h-[4px] bg-[#031126]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Women [toggle] Men Pill Switch */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[15px] font-bold cursor-pointer ${
                        gender === "women" ? "text-[#031126]" : "text-[#8e9aab]"
                      }`}
                      onClick={() => setGender("women")}
                    >
                      Women
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={gender === "men"}
                      aria-label="Toggle Women or Men rankings"
                      onClick={() => setGender(gender === "women" ? "men" : "women")}
                      className="relative w-12 h-6 rounded-full bg-[#071834] transition-colors cursor-pointer p-1"
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-[#cb94e6] transition-transform duration-200 ${
                          gender === "men" ? "translate-x-6" : "translate-x-0"
                        }`}
                      />
                    </button>
                    <span
                      className={`text-[15px] font-bold cursor-pointer ${
                        gender === "men" ? "text-[#031126]" : "text-[#8e9aab]"
                      }`}
                      onClick={() => setGender("men")}
                    >
                      Men
                    </span>
                  </div>
                </div>
              )}

              {/* Leaderboard Table */}
              {category === "team" ? (
                <div className="overflow-x-auto rounded-lg border border-[#e4eaf1] shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#05162E] text-white text-[13px] lg:text-[14px] font-bold uppercase tracking-[0.08em]">
                        <th className="py-4 px-4 w-20">RANK</th>
                        <th className="py-4 px-4">NATION</th>
                        <th className="py-4 px-4 text-right">BOULDER</th>
                        <th className="py-4 px-4 text-right">LEAD</th>
                        <th className="py-4 px-4 text-right">SPEED</th>
                        <th className="py-4 px-4 text-right">TOTAL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#edf1f7]">
                      {TEAM_RANKINGS.map((t) => (
                        <tr key={t.noc} className="hover:bg-[#f7f9fc] transition-colors">
                          <td
                            className={`py-4 px-4 text-[20px] font-bold ${
                              MEDAL_COLOR[t.rank] || "text-[#031126]"
                            }`}
                          >
                            {t.rank}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <FlagBadge type={t.flagType} size={28} />
                              <span className="font-bold text-[#031126]">{t.nation}</span>
                              <span className="text-xs font-bold text-[#7e7e7e]">{t.noc}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right font-medium text-[#2a3746]">
                            {t.boulderPts.toLocaleString("en-US")}
                          </td>
                          <td className="py-4 px-4 text-right font-medium text-[#2a3746]">
                            {t.leadPts.toLocaleString("en-US")}
                          </td>
                          <td className="py-4 px-4 text-right font-medium text-[#2a3746]">
                            {t.speedPts.toLocaleString("en-US")}
                          </td>
                          <td
                            className={`py-4 px-4 text-right text-[18px] font-bold ${
                              MEDAL_COLOR[t.rank] || "text-[#031126]"
                            }`}
                          >
                            {t.total.toLocaleString("en-US")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="overflow-hidden rounded-lg border border-[#e4eaf1] shadow-sm">
                  {/* Dark Navy Header Bar */}
                  <div className="grid grid-cols-[64px_1fr_105px_95px] sm:grid-cols-[80px_1fr_130px_115px] bg-[#05162E] text-white text-[13px] lg:text-[14px] font-bold uppercase tracking-[0.08em] py-4 px-4 lg:px-6 shadow">
                    <span>RANK</span>
                    <span>NAME</span>
                    <span>NATION</span>
                    <span className="text-right">POINTS</span>
                  </div>

                  <div className="divide-y divide-[#edf1f7]">
                    {rows.map((entry) => {
                      const isTop3 = entry.rank <= 3;
                      const medalCls = MEDAL_COLOR[entry.rank] || "text-[#031126]";
                      return (
                        <div
                          key={`${entry.rank}-${entry.lastName}`}
                          className={[
                            "grid grid-cols-[64px_1fr_105px_95px] sm:grid-cols-[80px_1fr_130px_115px] items-center px-4 lg:px-6 transition-colors",
                            isTop3
                              ? "py-4 lg:py-5 bg-white hover:bg-[#fafbfd] shadow-[inset_0_-1px_0_#e9eff6]"
                              : "py-3.5 bg-white hover:bg-[#f7f9fc]",
                          ].join(" ")}
                        >
                          {/* Rank */}
                          <span
                            className={[
                              "font-bold",
                              isTop3 ? `text-[28px] lg:text-[34px] ${medalCls}` : "text-[18px] text-[#031126]",
                            ].join(" ")}
                          >
                            {entry.rank}
                          </span>

                          {/* Name (+ Portrait for Top 3) */}
                          <div className="flex items-center gap-4 min-w-0 pr-2">
                            {isTop3 && entry.image && (
                              <div className="hidden sm:block w-16 h-16 shrink-0 rounded-full overflow-hidden bg-white border border-[#e9eff6]">
                                <img
                                  src={entry.image}
                                  alt={`${entry.firstName} ${entry.lastName}`}
                                  className="w-full h-full object-cover object-top mix-blend-multiply"
                                />
                              </div>
                            )}
                            <div className="flex flex-wrap items-baseline gap-x-2 min-w-0">
                              <span className="text-[15px] lg:text-[16px] uppercase text-[#2a3746]">
                                {entry.firstName}
                              </span>
                              <span className="text-[16px] lg:text-[19px] font-bold uppercase text-[#031126] truncate">
                                {entry.lastName}
                              </span>
                            </div>
                          </div>

                          {/* Nation */}
                          <div className="flex items-center gap-2">
                            <FlagBadge type={entry.flagType} size={26} />
                            <span className="text-[14px] font-bold uppercase text-[#071834]">
                              {entry.noc}
                            </span>
                          </div>

                          {/* Points */}
                          <span
                            className={[
                              "text-right font-bold tabular-nums",
                              isTop3 ? `text-[20px] lg:text-[22px] ${medalCls}` : "text-[16px] text-[#031126]",
                            ].join(" ")}
                          >
                            {entry.points.toLocaleString("en-US")}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: UPCOMING EVENTS Panel */}
            <aside className="bg-[#f0f4f9] rounded-lg p-5 lg:p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-[20px] font-bold uppercase tracking-[0.04em] text-[#031126]">
                  UPCOMING EVENTS
                </h2>
                <Link
                  href="/calendar/index"
                  className="text-[12px] font-bold uppercase text-[#00b16a] hover:underline"
                >
                  ALL &rarr;
                </Link>
              </div>

              <div className="flex flex-col gap-4">
                {CALENDAR_EVENTS.slice(0, 4).map((ev) => (
                  <Link
                    key={ev.id}
                    href="/calendar/index"
                    className="block bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="text-[32px] font-bold leading-none text-[#9563ad]">
                      {ev.days}
                    </div>
                    <div className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#031126] mt-1">
                      {ev.monthYear}
                    </div>
                    <hr className="my-3 border-[#d7e1ec]" />
                    <div className="flex flex-wrap gap-2 mb-1.5">
                      {ev.disciplines.map((d) => (
                        <span
                          key={d}
                          className={`text-[12px] font-bold uppercase tracking-[0.08em] ${
                            d === "BOULDER"
                              ? "text-[#c98000]"
                              : d === "LEAD"
                                ? "text-[#008291]"
                                : "text-[#e60042]"
                          }`}
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-[16px] font-semibold text-[#031126] leading-snug">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-[#4d5b6d] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {ev.location}
                    </p>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}

export default function RankingsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <RankingsContent />
    </Suspense>
  );
}
