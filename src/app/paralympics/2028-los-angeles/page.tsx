import React from "react";
import Link from "next/link";
import { SubpageBanner } from "@/components/SubpageBanner";
import { SkewedButton } from "@/components/SkewedButton";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";

export default function ParalympicsLA28Page() {
  return (
    <div className="bg-white">
      <SubpageBanner title="PARALYMPIC GAMES LA28" theme="purple" />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-10 lg:gap-14 items-start">
            <div className="flex flex-col gap-6 text-[16px] lg:text-[17px] leading-[175%] text-[#2a3746]">
              <p className="text-[19px] lg:text-[21px] font-semibold text-[#031126] leading-[155%]">
                History will be made in Los Angeles as Para Climbing makes its long-awaited debut on
                the official Paralympic Games programme in August 2028.
              </p>

              <p>
                Approved unanimously by the International Paralympic Committee Governing Board, LA28
                marks a defining milestone for adaptive athletes worldwide. Learn more about classes
                and competition format on our{" "}
                <Link href="/para-climbing/index" className="text-[#00b16a] underline font-semibold">
                  Para Climbing Hub
                </Link>
                .
              </p>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#031126] mb-3">
                  COMPETITION FORMAT
                </h3>
                <p>
                  Para Climbing at LA28 will feature top-rope Lead competition across approved men&apos;s
                  and women&apos;s sport classes, highlighting extraordinary strength, precision, and
                  route-reading mastery.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#031126] mb-3">
                  ROAD TO LA28
                </h3>
                <p>
                  Qualification runs through the 2027 World Climbing Para Championships and official
                  Para Series events listed on the{" "}
                  <Link href="/calendar/index" className="text-[#00b16a] underline font-semibold">
                    World Climbing Calendar
                  </Link>
                  .
                </p>
              </div>
            </div>

            <aside className="bg-[#f7f9fc] rounded-lg border border-[#e4eaf1] p-8 flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[#291342] to-[#9563ad] text-white flex flex-col items-center justify-center shadow-lg">
                <span className="text-[36px] font-extrabold tracking-tight leading-none">LA28</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffc859]">
                  PARALYMPIC DEBUT
                </span>
              </div>
              <p className="mt-5 text-[14px] text-[#4d5b6d] leading-relaxed">
                Los Angeles 2028 Paralympic Games · 15 – 27 August 2028 · Inaugural Para Climbing
                Medals.
              </p>
              <div className="mt-6">
                <SkewedButton href="/para-climbing/index" size="sm">
                  Explore Para Climbing
                </SkewedButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
