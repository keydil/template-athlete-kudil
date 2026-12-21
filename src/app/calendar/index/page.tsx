"use client";

import React, { useMemo, useState } from "react";
import { MapPin, X } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { CALENDAR_ARCHIVE, CalendarDetailEvent } from "@/data/subpagesData";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DISCIPLINE_COLOR: Record<CalendarDetailEvent["disciplineTone"], string> = {
  boulder: "text-[#c98000]",
  lead: "text-[#008291]",
  speed: "text-[#e60042]",
  purple: "text-[#9563ad]",
};

export default function CalendarPage() {
  const [season, setSeason] = useState<number>(2026);
  const [region, setRegion] = useState<string>("All");
  const [age, setAge] = useState<string>("All");
  const [organiser, setOrganiser] = useState<string>("All");
  const [activeModalEvent, setActiveModalEvent] = useState<{
    event: CalendarDetailEvent;
    mode: "info" | "reg";
  } | null>(null);

  const filteredEvents = useMemo(() => {
    return CALENDAR_ARCHIVE.filter((ev) => {
      if (ev.season !== season) return false;
      if (region !== "All" && ev.region !== region) return false;
      if (age !== "All" && ev.age !== age) return false;
      if (organiser !== "All" && ev.organiser !== organiser) return false;
      return true;
    }).sort((a, b) => a.monthIndex - b.monthIndex);
  }, [season, region, age, organiser]);

  const groupedByMonth = useMemo(() => {
    const map = new Map<number, { label: string; events: CalendarDetailEvent[] }>();
    filteredEvents.forEach((ev) => {
      const existing = map.get(ev.monthIndex);
      if (existing) {
        existing.events.push(ev);
      } else {
        map.set(ev.monthIndex, { label: ev.monthLabel, events: [ev] });
      }
    });
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [filteredEvents]);

  const activeMonthsSet = useMemo(
    () => new Set(groupedByMonth.map(([idx]) => idx)),
    [groupedByMonth]
  );

  const jumpToMonth = (monthIdx: number) => {
    const target = document.getElementById(`month-${monthIdx}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-white">
      <SubpageBanner title="CALENDAR" theme="silver" />

      <section className="py-10 lg:py-14">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 lg:gap-12 items-start">
            {/* Left Sidebar: Season Selector + Right-Aligned Vertical Month Index */}
            <aside className="lg:sticky lg:top-[124px]">
              <label
                htmlFor="season-select"
                className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#7e7e7e] mb-2"
              >
                SEASON
              </label>
              <select
                id="season-select"
                value={season}
                onChange={(e) => setSeason(Number(e.target.value))}
                className="w-full h-11 px-3 border border-[#c7d3e0] rounded bg-white text-[#031126] font-semibold text-[15px] focus:outline-none focus:border-[#00b16a]"
              >
                <option value={2027}>2027</option>
                <option value={2026}>2026</option>
              </select>

              <nav
                aria-label="Calendar months"
                className="hidden lg:flex flex-col items-end mt-8 pr-4 border-r border-[#d7e1ec] gap-2.5"
              >
                {MONTHS.map((m, idx) => {
                  const hasEvents = activeMonthsSet.has(idx);
                  return (
                    <button
                      key={m}
                      type="button"
                      disabled={!hasEvents}
                      onClick={() => jumpToMonth(idx)}
                      className={[
                        "text-[15px] transition-colors text-right",
                        hasEvents
                          ? "text-[#031126] font-semibold hover:text-[#00b16a] cursor-pointer"
                          : "text-[#c4cdd8] cursor-default",
                      ].join(" ")}
                    >
                      {m}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Column: Filter Bar + Month-Grouped Event Cards */}
            <div>
              {/* 3-Dropdown Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 pb-6 border-b border-[#e6ecf2]">
                <div>
                  <label
                    htmlFor="filter-region"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#7e7e7e] mb-2"
                  >
                    REGION
                  </label>
                  <select
                    id="filter-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full h-11 px-3 border border-[#c7d3e0] rounded bg-white text-[#031126] text-[15px] font-medium focus:outline-none focus:border-[#00b16a]"
                  >
                    <option value="All">All</option>
                    <option value="World">World</option>
                    <option value="Africa">Africa</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                    <option value="Pan-America">Pan-America</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filter-age"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#7e7e7e] mb-2"
                  >
                    AGE
                  </label>
                  <select
                    id="filter-age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full h-11 px-3 border border-[#c7d3e0] rounded bg-white text-[#031126] text-[15px] font-medium focus:outline-none focus:border-[#00b16a]"
                  >
                    <option value="All">All</option>
                    <option value="Open">Open</option>
                    <option value="Youth">Youth</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filter-organiser"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#7e7e7e] mb-2"
                  >
                    ORGANISER
                  </label>
                  <select
                    id="filter-organiser"
                    value={organiser}
                    onChange={(e) => setOrganiser(e.target.value)}
                    className="w-full h-11 px-3 border border-[#c7d3e0] rounded bg-white text-[#031126] text-[15px] font-medium focus:outline-none focus:border-[#00b16a]"
                  >
                    <option value="All">All</option>
                    <option value="World Climbing">World Climbing</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Event Month Groups */}
              {groupedByMonth.length === 0 ? (
                <div className="py-16 text-center bg-[#f7f9fc] rounded-lg border border-[#e6ecf2]">
                  <p className="text-lg font-semibold text-[#031126]">
                    No events match your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRegion("All");
                      setAge("All");
                      setOrganiser("All");
                    }}
                    className="mt-3 text-sm font-semibold underline text-[#00b16a] cursor-pointer"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-12">
                  {groupedByMonth.map(([monthIdx, group]) => (
                    <div
                      key={monthIdx}
                      id={`month-${monthIdx}`}
                      className="scroll-mt-[125px]"
                    >
                      <h2 className="text-[24px] lg:text-[28px] font-bold text-[#00b16a] pb-2 border-b border-[#d7e1ec] mb-6">
                        {group.label}
                      </h2>

                      <div className="flex flex-col gap-5">
                        {group.events.map((ev) => (
                          <article
                            key={ev.id}
                            className="bg-white rounded-lg border border-[#e6ecf2] shadow-[0_4px_20px_rgba(3,17,38,0.06)] hover:shadow-[0_8px_28px_rgba(3,17,38,0.11)] transition-shadow p-5 lg:p-6"
                          >
                            {/* Top Row: Oversized Grey Day + Month/Year | Colored Discipline */}
                            <div className="flex flex-wrap items-baseline gap-3 mb-3">
                              <span className="text-[28px] lg:text-[34px] font-bold leading-none text-[#556170]">
                                {ev.days}
                              </span>
                              <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#7e7e7e]">
                                {ev.monthYear}
                              </span>
                              <span className="text-[#c7d3e0] font-light">|</span>
                              <span
                                className={`text-[14px] font-bold uppercase tracking-[0.09em] ${
                                  DISCIPLINE_COLOR[ev.disciplineTone]
                                }`}
                              >
                                {ev.discipline}
                              </span>
                              <span className="ml-auto text-[12px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#f3f6f9] text-[#4d5b6d]">
                                {ev.region} · {ev.age}
                              </span>
                            </div>

                            {/* Middle Row: Event Title + Location */}
                            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 items-center pb-4">
                              <h3 className="text-[20px] lg:text-[23px] font-bold text-[#031126] leading-snug">
                                {ev.title}
                              </h3>
                              <div className="flex items-center gap-1.5 text-[15px] text-[#2a3746] md:justify-end">
                                <MapPin className="w-4 h-4 text-[#071834] shrink-0" />
                                <span>{ev.location}</span>
                              </div>
                            </div>

                            {/* Bottom Row: Hairline Divider + Emerald Links */}
                            <div className="pt-3.5 border-t border-[#edf1f7] flex flex-wrap items-center gap-6">
                              <button
                                type="button"
                                onClick={() => setActiveModalEvent({ event: ev, mode: "info" })}
                                className="text-[14px] font-semibold text-[#00b16a] underline underline-offset-4 hover:text-[#008291] cursor-pointer"
                              >
                                Info sheet
                              </button>
                              <button
                                type="button"
                                onClick={() => setActiveModalEvent({ event: ev, mode: "reg" })}
                                className="text-[14px] font-semibold text-[#00b16a] underline underline-offset-4 hover:text-[#008291] cursor-pointer"
                              >
                                Registrations
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <PartnersSection />

      {/* Event Info / Registration Preview Modal */}
      {activeModalEvent && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveModalEvent(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-lg shadow-2xl overflow-hidden border border-[#d7e1ec]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#071834] text-white px-6 py-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5fd2ed]">
                {activeModalEvent.mode === "info" ? "EVENT INFO SHEET" : "EVENT REGISTRATIONS"}
              </span>
              <button
                type="button"
                onClick={() => setActiveModalEvent(null)}
                className="text-white/70 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#9563ad]">
                {activeModalEvent.event.days} {activeModalEvent.event.monthYear} ·{" "}
                {activeModalEvent.event.discipline}
              </p>
              <h3 className="text-xl font-bold text-[#031126] mt-1">
                {activeModalEvent.event.title}
              </h3>
              <p className="text-sm text-[#4d5b6d] mt-1 flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {activeModalEvent.event.location}
              </p>

              <div className="mt-5 p-4 rounded bg-[#f3f6f9] text-sm text-[#2a3746]">
                {activeModalEvent.mode === "info" ? (
                  <>
                    <p className="font-semibold text-[#031126]">Document summary:</p>
                    <p className="mt-1">{activeModalEvent.event.infoSheet}</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-[#031126]">Registration status:</p>
                    <p className="mt-1">{activeModalEvent.event.registrationStatus}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
