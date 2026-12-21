import React from "react";
import Link from "next/link";
import { SubpageBanner } from "@/components/SubpageBanner";
import { SkewedButton } from "@/components/SkewedButton";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";

export default function OlympicsLA28Page() {
  return (
    <div className="bg-white">
      <SubpageBanner title="OLYMPIC GAMES LA28" theme="silver" />

      {/* Primary 65% Left / 35% Right Section */}
      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-10 lg:gap-14 items-start">
            {/* Left Rich Prose */}
            <div className="flex flex-col gap-6 text-[16px] lg:text-[17px] leading-[175%] text-[#2a3746]">
              <p className="text-[19px] lg:text-[21px] font-semibold text-[#031126] leading-[155%]">
                Sport Climbing returns for its third consecutive Olympic Games at Los Angeles 2028—and
                for the first time in Olympic history, Boulder, Lead, and Speed will each award their
                own standalone sets of Olympic medals.
              </p>

              <p>
                Following unforgettable Olympic debuts at Tokyo 2020 and electric capacity crowds at
                Paris 2024, LA28 expands the competition programme to six medal events (Men&apos;s and
                Women&apos;s{" "}
                <Link href="/boulder/index" className="text-[#00b16a] underline font-semibold">
                  Boulder
                </Link>
                ,{" "}
                <Link href="/lead/index" className="text-[#00b16a] underline font-semibold">
                  Lead
                </Link>
                , and{" "}
                <Link href="/speed/index" className="text-[#00b16a] underline font-semibold">
                  Speed
                </Link>
                ), welcoming 76 of the world&apos;s finest climbers to Southern California.
              </p>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#031126] mb-3">
                  THE VENUE
                </h3>
                <p>
                  Competitions will take place in the heart of Los Angeles at the iconic Long Beach /
                  DTLA coastal sport climbing showcase venue, featuring dramatic outdoor finals walls
                  illuminated against the Pacific skyline.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#031126] mb-3">
                  SCHEDULE (UTC-7:00)
                </h3>
                <p>
                  Olympic Sport Climbing events are scheduled across nine action-packed days in July
                  2028, opening with Speed qualifications and culminating in prime-time evening Boulder
                  and Lead finals. Track lead-up events on the{" "}
                  <Link href="/calendar/index" className="text-[#00b16a] underline font-semibold">
                    official World Climbing Calendar
                  </Link>
                  .
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#031126] mb-3">
                  QUALIFICATION SYSTEMS
                </h3>
                <p>
                  Athletes earn quota places through the 2027 World Championships, Continental
                  Qualifiers, and the 2028 Olympic Qualifier Series. Follow current standings on the{" "}
                  <Link href="/rankings/world" className="text-[#00b16a] underline font-semibold">
                    World Rankings
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Right Sidebar: LA28 Emblem + Official Website CTA */}
            <aside className="bg-[#f7f9fc] rounded-lg border border-[#e4eaf1] p-8 flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full bg-[#071834] text-white flex flex-col items-center justify-center shadow-lg">
                <span className="text-[38px] font-extrabold tracking-tight leading-none">LA28</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#5fd2ed]">
                  OLYMPIC GAMES
                </span>
              </div>
              <p className="mt-5 text-[14px] text-[#4d5b6d] leading-relaxed">
                Los Angeles 2028 Olympic Games · 14 – 30 July 2028 · 6 Sport Climbing Medal Events.
              </p>
              <div className="mt-6">
                <SkewedButton href="/calendar/index" size="sm">
                  Official Website
                </SkewedButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Full-Width Visual Banner */}
      <section className="wc-container max-w-[1260px] mb-12">
        <figure className="relative rounded-lg overflow-hidden aspect-[16/7] bg-[#071834]">
          <img
            src="/images/hero.jpg"
            alt="Olympic Games LA28 Climbing Showcase"
            className="w-full h-full object-cover"
          />
          <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-white text-sm font-medium">
            Olympic Sport Climbing showcase wall — Road to Los Angeles 2028
          </figcaption>
        </figure>
      </section>

      {/* 2-Column Feature Story + Pull-Quote Block */}
      <section className="py-10 lg:py-14 bg-[#f7f9fc]">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#9563ad]">
                ATHLETE PERSPECTIVE
              </span>
              <h2 className="mt-2 text-[26px] lg:text-[32px] font-bold uppercase text-[#031126] leading-tight">
                THREE DISCIPLINES, THREE DREAMS ON HOME SOIL
              </h2>
              <p className="mt-4 text-[16px] leading-[170%] text-[#2a3746]">
                With separate medals for Boulder, Lead, and Speed at LA28, specialists across every
                corner of the sport now have a clear pathway to Olympic gold while all-rounders can
                chase historic multi-medal campaigns.
              </p>
            </div>

            <blockquote className="bg-white rounded-lg p-7 lg:p-8 border-l-4 border-[#cb94e6] shadow-sm">
              <p className="text-[20px] lg:text-[23px] font-semibold italic leading-[150%] text-[#031126]">
                &ldquo;Seeing Boulder, Lead, and Speed each stand on their own Olympic stage in Los
                Angeles is the moment our whole climbing community has dreamed about for decades.&rdquo;
              </p>
              <footer className="mt-4 text-sm font-bold uppercase tracking-[0.08em] text-[#00b16a]">
                — NATHANIEL COLEMAN · OLYMPIC SILVER MEDALLIST
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
