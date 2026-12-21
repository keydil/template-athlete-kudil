import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TOP_ATHLETES } from "@/data/siteContent";

const DISCIPLINE_TEXT: Record<"boulder" | "lead" | "speed", string> = {
  boulder: "text-[#c98000]",
  lead: "text-[#008291]",
  speed: "text-[#e60042]",
};

function CircularFlag({ type }: { type: "jpn" | "gbr" | "usa" | "chn" }) {
  if (type === "jpn") {
    return (
      <svg viewBox="0 0 32 32" className="w-[30px] h-[30px] rounded-full border border-[#d7e1ec] shrink-0">
        <rect width="32" height="32" fill="#ffffff" />
        <circle cx="16" cy="16" r="7.5" fill="#bc002d" />
      </svg>
    );
  }
  if (type === "chn") {
    return (
      <svg viewBox="0 0 32 32" className="w-[30px] h-[30px] rounded-full border border-[#d7e1ec] shrink-0">
        <rect width="32" height="32" fill="#de2910" />
        <polygon points="10,7 11.4,11.2 15.8,11.2 12.2,13.8 13.6,18 10,15.4 6.4,18 7.8,13.8 4.2,11.2 8.6,11.2" fill="#ffde00" />
        <circle cx="19" cy="8.5" r="1.2" fill="#ffde00" />
        <circle cx="21" cy="12" r="1.2" fill="#ffde00" />
        <circle cx="21" cy="16" r="1.2" fill="#ffde00" />
        <circle cx="19" cy="19.5" r="1.2" fill="#ffde00" />
      </svg>
    );
  }
  if (type === "usa") {
    return (
      <svg viewBox="0 0 32 32" className="w-[30px] h-[30px] rounded-full border border-[#d7e1ec] shrink-0">
        <rect width="32" height="32" fill="#ffffff" />
        <rect y="0" width="32" height="3" fill="#b22234" />
        <rect y="6" width="32" height="3" fill="#b22234" />
        <rect y="12" width="32" height="3" fill="#b22234" />
        <rect y="18" width="32" height="3" fill="#b22234" />
        <rect y="24" width="32" height="3" fill="#b22234" />
        <rect y="30" width="32" height="3" fill="#b22234" />
        <rect width="16" height="16" fill="#3c3b6e" />
        <circle cx="5" cy="5" r="1" fill="#fff" />
        <circle cx="10" cy="5" r="1" fill="#fff" />
        <circle cx="7.5" cy="9" r="1" fill="#fff" />
        <circle cx="5" cy="12.5" r="1" fill="#fff" />
        <circle cx="10" cy="12.5" r="1" fill="#fff" />
      </svg>
    );
  }
  // GBR
  return (
    <svg viewBox="0 0 32 32" className="w-[30px] h-[30px] rounded-full border border-[#d7e1ec] shrink-0">
      <rect width="32" height="32" fill="#012169" />
      <path d="M0 0 L32 32 M32 0 L0 32" stroke="#ffffff" strokeWidth="6" />
      <path d="M0 0 L32 32 M32 0 L0 32" stroke="#c8102e" strokeWidth="2.4" />
      <path d="M16 0 V32 M0 16 H32" stroke="#ffffff" strokeWidth="8" />
      <path d="M16 0 V32 M0 16 H32" stroke="#c8102e" strokeWidth="4.5" />
    </svg>
  );
}

export function TopAthletesSection() {
  return (
    <section
      id="top-athletes"
      className="relative py-12 lg:py-16 bg-[#f7f9fc] overflow-hidden"
    >
      {/* Subtle geometric climbing-ring pattern background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.45] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="wc-athletes-rings" width="260" height="260" patternUnits="userSpaceOnUse">
            <circle cx="130" cy="130" r="105" fill="none" stroke="#e2eaf3" strokeWidth="1.2" />
            <circle cx="130" cy="130" r="68" fill="none" stroke="#e2eaf3" strokeWidth="1" strokeDasharray="6 8" />
            <circle cx="24" cy="24" r="18" fill="none" stroke="#e8eff7" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wc-athletes-rings)" />
      </svg>

      <div className="wc-container relative z-10">
        {/* Stacked Header */}
        <div className="mb-8 lg:mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#031126]">
            TOP ATHLETES
          </h2>
          <p className="mt-1 text-[20px] lg:text-[28px] font-medium uppercase leading-[130%] text-[#09285c]">
            WORLD RANKING LEADERS
          </p>
        </div>

        {/* 3-Column x 2-Row Grid grouped vertically by discipline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-2 gap-x-6 gap-y-10">
          {TOP_ATHLETES.map((athlete, idx) => (
            <div key={athlete.id} className="flex flex-col">
              {/* White Rounded Athlete Card */}
              <div className="group relative bg-white rounded-lg h-[260px] p-6 overflow-hidden flex shadow-[0_4px_22px_rgba(3,17,38,0.06)] border border-[#e9eff6] hover:shadow-[0_10px_28px_rgba(3,17,38,0.11)] transition-shadow">
                {/* Left Typography & Flag Column */}
                <div className="relative z-10 flex flex-col justify-between max-w-[66%]">
                  <div>
                    <div className="text-[15px] lg:text-[17px] font-bold uppercase tracking-[0.04em] text-[#071834]">
                      {athlete.genderLabel}
                    </div>
                    <div
                      className={`text-[36px] xl:text-[46px] font-bold leading-[105%] -mt-0.5 ${DISCIPLINE_TEXT[athlete.disciplineTone]}`}
                    >
                      {athlete.discipline}
                    </div>
                    <div className="mt-3 text-[15px] lg:text-[17px] font-bold uppercase tracking-[0.04em] text-[#031126]">
                      {athlete.firstName}
                    </div>
                    <div className="text-[22px] lg:text-[26px] font-semibold uppercase leading-[110%] text-[#031126] line-clamp-2">
                      {athlete.lastName}
                    </div>
                  </div>

                  {/* Bottom-left circular flag + 3-letter NOC */}
                  <div className="flex items-center gap-2.5 pt-2">
                    <CircularFlag type={athlete.flagColors.type} />
                    <span className="text-[15px] font-bold uppercase tracking-[0.08em] text-[#071834]">
                      {athlete.noc}
                    </span>
                  </div>
                </div>

                {/* Right Cutout Athlete Portrait */}
                <div
                  className="absolute right-[-18px] bottom-0 h-[92%] w-[56%] pointer-events-none flex items-end justify-end"
                  style={{
                    maskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%)",
                  }}
                >
                  <img
                    src={athlete.image}
                    alt={`${athlete.firstName} ${athlete.lastName}`}
                    className={`h-full w-full object-contain object-right-bottom mix-blend-multiply brightness-[1.06] contrast-[1.06] transition-transform duration-300 group-hover:scale-105 ${
                      idx === 5 ? "-scale-x-100" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Standalone Ranking CTA Link below card */}
              <Link
                href={`/rankings/world?discipline=${athlete.disciplineTone}&gender=${
                  athlete.genderLabel === "WOMEN'S" ? "women" : "men"
                }`}
                className="mt-4 inline-flex items-center gap-1.5 text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.03em] text-[#031126] hover:text-[#008291] transition-colors self-start"
              >
                <span>{athlete.ctaLabel}</span>
                <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
