import React from "react";

export type BannerTheme = "silver" | "rankings" | "boulder" | "lead" | "speed" | "purple";

interface SubpageBannerProps {
  title: string;
  subtitle?: string;
  theme?: BannerTheme;
  variant?: "standard" | "tall-slanted";
}

const THEME_GRADIENT: Record<BannerTheme, string> = {
  silver: "from-[#3a3f47] via-[#757a82] to-[#b5b8bd]",
  rankings: "from-[#2d3228] via-[#5d6051] to-[#9b9888]",
  boulder: "from-[#4e2d00] via-[#9c6100] to-[#db9414]",
  lead: "from-[#013940] via-[#006975] to-[#0da2b3]",
  speed: "from-[#5c001b] via-[#b80035] to-[#f01958]",
  purple: "from-[#291342] via-[#673791] to-[#b176db]",
};

export function SubpageBanner({
  title,
  subtitle,
  theme = "silver",
  variant = "standard",
}: SubpageBannerProps) {
  const isTall = variant === "tall-slanted";

  return (
    <section
      className={[
        "relative w-full overflow-hidden bg-gradient-to-r text-white",
        THEME_GRADIENT[theme],
        isTall
          ? "min-h-[210px] lg:min-h-[250px] flex items-center wc-hero-clip"
          : "min-h-[135px] lg:min-h-[160px] flex items-center justify-center",
      ].join(" ")}
    >
      {/* Signature World Climbing organic climbing-hold blobs + fine dot-matrix overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`wc-dots-${theme}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#ffffff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#wc-dots-${theme})`} />
        <path
          d="M-60 120 C80 10, 260 20, 340 130 C410 220, 210 290, 60 250 Z"
          fill="rgba(255,255,255,0.16)"
        />
        <path
          d="M1120 -40 C1280 -20, 1460 60, 1380 185 C1300 270, 1080 210, 1030 95 Z"
          fill="rgba(7,24,52,0.22)"
        />
        <ellipse cx="72%" cy="55%" rx="190" ry="95" fill="rgba(255,255,255,0.09)" />
      </svg>

      <div
        className={[
          "wc-container relative z-10 py-8",
          isTall ? "text-left pb-12" : "text-center",
        ].join(" ")}
      >
        <h1 className="text-[32px] sm:text-[42px] lg:text-[52px] font-bold uppercase tracking-[0.03em] leading-[110%] drop-shadow-sm">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2.5 text-[13px] lg:text-[15px] font-semibold uppercase tracking-[0.14em] text-white/85">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
