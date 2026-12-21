"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NAV_ITEMS, NavItem } from "@/data/siteContent";

function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.href && pathname === item.href) return true;
  if (item.href === "/rankings/world" && pathname.startsWith("/rankings")) return true;
  if (item.dropdown) {
    return item.dropdown.some((sub) => pathname === sub.href);
  }
  return false;
}

export function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[76px] lg:h-[100px] bg-[#071834] text-white flex items-center shadow-[0_2px_12px_rgba(3,17,38,0.28)]">
        <div ref={navRef} className="wc-container flex items-center justify-between gap-4">
          {/* Left: Logo + Primary Nav */}
          <div className="flex items-center gap-4 xl:gap-7">
            <Link href="/" className="mr-2 shrink-0" aria-label="World Climbing Homepage">
              <BrandMark size="header" />
            </Link>

            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-3 xl:gap-5">
              {NAV_ITEMS.map((item) => {
                const isOpen = openDropdown === item.label;
                const isActive = isNavItemActive(item, pathname);

                if (item.dropdown) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                        aria-expanded={isOpen}
                        className={[
                          "relative inline-flex items-center gap-1 py-2 text-[15px] xl:text-[18px] 2xl:text-[20px]",
                          "font-semibold uppercase leading-[40px] tracking-[0.6px] transition-colors cursor-pointer whitespace-nowrap",
                          isOpen ? "text-[#5fd2ed]" : "text-white hover:text-[#5fd2ed]",
                        ].join(" ")}
                      >
                        {item.label}
                        {isActive && (
                          <span
                            className="absolute left-0 right-0 bottom-1 h-[3px] bg-white"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      {/* Skewed -11deg World Climbing Dropdown */}
                      {isOpen && (
                        <div className="absolute top-full -left-4 pt-0 z-50">
                          <div className="min-w-[240px] p-6 bg-[#071834] -skew-x-[11deg] origin-top flex flex-col gap-3 shadow-2xl border-t border-white/10">
                            {item.dropdown.map((sub) => {
                              const subActive = pathname === sub.href;
                              return (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className={[
                                    "skew-x-[11deg] text-[17px] xl:text-[19px] font-medium italic uppercase leading-[24px] tracking-[0.03em] transition-colors whitespace-nowrap",
                                    subActive
                                      ? "text-[#5fd2ed]"
                                      : "text-white hover:text-[#5fd2ed]",
                                  ].join(" ")}
                                >
                                  {sub.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    className={[
                      "relative py-2 text-[15px] xl:text-[18px] 2xl:text-[20px] font-semibold uppercase leading-[40px] tracking-[0.6px] transition-colors whitespace-nowrap",
                      isActive ? "text-[#5fd2ed]" : "text-white hover:text-[#5fd2ed]",
                    ].join(" ")}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 bottom-1 h-[3px] bg-white"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Search Route Link + Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/search"
              className={[
                "inline-flex items-center gap-2 text-[16px] xl:text-[19px] font-semibold uppercase tracking-[0.6px] transition-colors",
                pathname === "/search"
                  ? "text-[#5fd2ed]"
                  : "text-white hover:text-[#5fd2ed]",
              ].join(" ")}
              aria-label="Search site"
            >
              <Search className="w-5 h-5" strokeWidth={2.2} />
              <span className="hidden sm:inline">SEARCH</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 text-white hover:text-[#5fd2ed] cursor-pointer"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[76px] z-40 bg-[#071834] text-white overflow-y-auto lg:hidden p-6">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item, pathname);
              if (item.dropdown) {
                const expanded = mobileAccordion === item.label;
                return (
                  <div key={item.label} className="border-b border-white/10 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileAccordion(expanded ? null : item.label)}
                      className="w-full flex items-center justify-between py-3 text-[18px] font-semibold uppercase tracking-[0.6px] text-left cursor-pointer"
                    >
                      <span className={expanded || isActive ? "text-[#5fd2ed]" : "text-white"}>
                        {item.label}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${
                          expanded ? "rotate-180 text-[#5fd2ed]" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="flex flex-col gap-2.5 pl-4 pb-3">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={[
                              "text-[16px] italic uppercase font-medium transition-colors",
                              pathname === sub.href
                                ? "text-[#5fd2ed]"
                                : "text-white/85 hover:text-[#5fd2ed]",
                            ].join(" ")}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href || "/"}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "py-3 border-b border-white/10 text-[18px] font-semibold uppercase tracking-[0.6px] transition-colors",
                    isActive ? "text-[#5fd2ed]" : "text-white hover:text-[#5fd2ed]",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
