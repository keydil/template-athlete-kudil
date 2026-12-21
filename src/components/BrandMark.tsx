import React from "react";
import { SITE_META } from "@/data/siteContent";

interface BrandMarkProps {
  size?: "header" | "footer";
}

export function BrandMark({ size = "header" }: BrandMarkProps) {
  const iconSize = size === "footer" ? 56 : 50;

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      {/* Multi-shape colorful mosaic globe emblem inspired by World Climbing */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:rotate-6"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`wc-globe-${size}`}>
            <circle cx="32" cy="32" r="29" />
          </clipPath>
        </defs>
        <g clipPath={`url(#wc-globe-${size})`}>
          <circle cx="32" cy="32" r="30" fill="#0b2247" />
          {/* Top-left vibrant magenta & cyan holds */}
          <path d="M2 14 C12 6, 26 8, 22 22 C18 31, 4 28, 2 14 Z" fill="#ff017e" />
          <path d="M18 3 C31 1, 42 7, 36 17 C29 24, 16 17, 18 3 Z" fill="#5fd2ed" />
          {/* Top-right golden amber & lavender holds */}
          <path d="M39 5 C52 7, 61 18, 53 27 C44 33, 35 20, 39 5 Z" fill="#ffc859" />
          <path d="M24 23 C33 17, 45 22, 42 35 C38 45, 22 40, 24 23 Z" fill="#cb94e6" />
          {/* Center-left teal & white holds */}
          <path d="M4 31 C15 26, 23 36, 17 48 C10 53, 1 44, 4 31 Z" fill="#008291" />
          <path d="M19 42 C29 39, 37 47, 31 58 C22 61, 14 52, 19 42 Z" fill="#f3f6f9" />
          {/* Right crimson & orange holds */}
          <path d="M45 29 C56 26, 63 37, 57 48 C49 54, 40 43, 45 29 Z" fill="#e60042" />
          <path d="M34 45 C44 41, 54 49, 47 60 C38 63, 30 55, 34 45 Z" fill="#c98000" />
          {/* Crisp accent pebbles */}
          <circle cx="14" cy="21" r="3.2" fill="#071834" />
          <circle cx="33" cy="30" r="3.6" fill="#071834" />
          <circle cx="48" cy="19" r="2.8" fill="#071834" />
          <circle cx="49" cy="40" r="3" fill="#071834" />
          <circle cx="25" cy="50" r="2.8" fill="#071834" />
        </g>
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Stacked wordmark */}
      <span className="flex flex-col leading-[0.95] tracking-[0.04em] text-white font-bold uppercase">
        <span className={size === "footer" ? "text-[22px]" : "text-[20px]"}>
          {SITE_META.brandTop}
        </span>
        <span className={size === "footer" ? "text-[22px]" : "text-[20px]"}>
          {SITE_META.brandBottom}
        </span>
      </span>
    </span>
  );
}
