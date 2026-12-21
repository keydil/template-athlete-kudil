import React from "react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { SkewedButton } from "@/components/SkewedButton";
import { FlagBadge } from "@/components/FlagBadge";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { DisciplineHubConfig, RANKINGS_DATA, RankingEntry } from "@/data/subpagesData";

const RANK_COLOR: Record<DisciplineHubConfig["tone"], string> = {
  boulder: "text-[#c98000]",
  lead: "text-[#008291]",
  speed: "text-[#e60042]",
  purple: "text-[#9563ad]",
};

function TopFiveRow({
  title,
  entries,
  tone,
  rankingHref,
}: {
  title: string;
  entries: RankingEntry[];
  tone: DisciplineHubConfig["tone"];
  rankingHref: string;
}) {
  return (
    <div className="mb-14 last:mb-0">
      <div className="flex flex-wrap items-center gap-5 mb-7">
        <h2 className="text-[24px] lg:text-[34px] font-bold uppercase tracking-[0.02em] text-[#031126]">
          {title}
        </h2>
        <SkewedButton href={rankingHref} size="sm">
          Ranking
        </SkewedButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {entries.map((athlete, idx) => (
          <div
            key={`${athlete.rank}-${athlete.lastName}`}
            className="relative bg-white rounded-lg border border-[#e6ecf2] shadow-[0_6px_22px_rgba(3,17,38,0.07)] hover:shadow-[0_12px_30px_rgba(3,17,38,0.12)] transition-shadow p-5 h-[285px] flex flex-col justify-between overflow-hidden"
          >
            <div className="relative z-10">
              <div
                className={`text-[34px] font-bold leading-none ${RANK_COLOR[tone]}`}
              >
                {String(athlete.rank).padStart(2, "0")}
              </div>
              <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#4d5b6d]">
                {athlete.firstName}
              </div>
              <div className="text-[19px] font-bold uppercase leading-tight text-[#031126] line-clamp-2">
                {athlete.lastName}
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-2 mt-auto">
              <FlagBadge type={athlete.flagType} size={24} />
              <span className="text-[13px] font-bold uppercase tracking-wider text-[#071834]">
                {athlete.noc}
              </span>
            </div>

            {/* Cutout portrait anchored bottom-right */}
            <div
              className="absolute right-[-12px] bottom-0 h-[62%] w-[68%] pointer-events-none flex items-end justify-end"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 26%, black 95%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 26%, black 95%, transparent 100%)",
              }}
            >
              <img
                src={
                  athlete.image ||
                  `/images/athlete-${((idx % 5) + 1)}.jpg`
                }
                alt={`${athlete.firstName} ${athlete.lastName}`}
                className="h-full w-full object-contain object-right-bottom mix-blend-multiply brightness-[1.06] contrast-[1.06]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DisciplineHubView({ config }: { config: DisciplineHubConfig }) {
  const womenTop5 = RANKINGS_DATA[config.rankingDiscipline].women.slice(0, 5);
  const menTop5 = RANKINGS_DATA[config.rankingDiscipline].men.slice(0, 5);

  return (
    <div className="bg-white">
      <SubpageBanner
        title={config.title}
        theme={config.tone}
        variant="tall-slanted"
      />

      {/* 2-Column Intro & Rules Block */}
      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1280px]">
          <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] gap-8 lg:gap-12 items-center">
            <div>
              <h2
                className={`text-[40px] lg:text-[54px] font-bold leading-none ${RANK_COLOR[config.tone]}`}
              >
                {config.heading}
              </h2>
              <span
                className="mt-4 block h-1.5 w-20 -skew-x-[45deg] bg-[#cb94e6]"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-[19px] lg:text-[21px] font-semibold leading-[150%] text-[#031126]">
                {config.leadParagraph}
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-[16px] leading-[160%] text-[#2a3746] list-disc pl-5 marker:text-[#00b16a]">
                {config.rules.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Top 5 Women & Men Sections */}
      <section className="py-12 lg:py-16 bg-[#f7f9fc]">
        <div className="wc-container">
          <TopFiveRow
            title={`WOMEN'S ${config.title} TOP 5`}
            entries={womenTop5}
            tone={config.tone}
            rankingHref={`/rankings/world?discipline=${config.rankingDiscipline}&gender=women`}
          />
          <TopFiveRow
            title={`MEN'S ${config.title} TOP 5`}
            entries={menTop5}
            tone={config.tone}
            rankingHref={`/rankings/world?discipline=${config.rankingDiscipline}&gender=men`}
          />
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
