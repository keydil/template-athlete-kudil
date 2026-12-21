/**
 * CENTRALIZED SITE CONTENT
 * --------------------------------------------------------------------------
 * Semua teks, menu navigasi, artikel, video, jadwal event, ranking atlet,
 * galeri, partner, dan footer dikumpulkan di sini.
 *
 * Nanti kalau mau ganti konten jadi tentang kopi (Kopi Dulu), cukup edit
 * file ini dan warna di src/app/globals.css tanpa perlu bongkar layout!
 */

export type AccentTone = "boulder" | "lead" | "speed" | "purple";

export const SITE_META = {
  brandTop: "WORLD",
  brandBottom: "CLIMBING",
  title: "World Climbing — Official Homepage",
  description:
    "Official World Climbing news, videos, season calendar, world ranking leaders, conversations, and photo galleries.",
  copyright: "@2026 ifsc-climbing.org All Rights Reserved",
};

export interface NavItem {
  label: string;
  href?: string;
  dropdown?: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "ATHLETES", href: "/rankings/world" },
  { label: "CALENDAR", href: "/calendar/index" },
  {
    label: "MULTIMEDIA",
    dropdown: [
      { label: "PHOTOS", href: "/photos/index" },
      { label: "VIDEO", href: "/videos/index" },
    ],
  },
  {
    label: "CLIMBING",
    dropdown: [
      { label: "BOULDER", href: "/boulder/index" },
      { label: "LEAD", href: "/lead/index" },
      { label: "SPEED", href: "/speed/index" },
      { label: "PARA CLIMBING", href: "/para-climbing/index" },
      { label: "MULTI-SPORT", href: "/multi-sport/index" },
      { label: "SPORT EQUIPMENT", href: "/resources/sport-equipment" },
      { label: "DEVELOPMENT", href: "/development/index" },
      { label: "INTEGRITY", href: "/integrity/index" },
      { label: "ANTI-DOPING", href: "/anti-doping/ad-index" },
    ],
  },
  { label: "OLYMPICS", href: "/olympics/2028-los-angeles" },
  { label: "PARALYMPICS", href: "/paralympics/2028-los-angeles" },
  {
    label: "ABOUT US",
    dropdown: [
      { label: "ABOUT", href: "/ifsc/index" },
      { label: "STRUCTURE", href: "/structure/index" },
      { label: "EXECUTIVE BOARD", href: "/executive-board/index" },
      { label: "GENERAL ASSEMBLY", href: "/general-assembly/26-trn/index" },
      { label: "NATIONAL FEDERATIONS", href: "/national-federations/index" },
      { label: "COMMISSIONS", href: "/commissions/index" },
      { label: "STAFF", href: "/staff/index" },
      { label: "SITE INDEX", href: "/ifsc/inside-world-climbing" },
    ],
  },
];

export interface HeroStory {
  tag: string;
  title: string;
  date: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface TopNewsCard {
  id: string;
  category: string;
  title: string;
  date: string;
  image: string;
  accent: AccentTone;
  href: string;
}

export const HERO_DATA: HeroStory = {
  tag: "NEWS",
  title: "Climbing one of nine sports still under Brisbane 2032 consideration",
  date: "16 DEC 2026",
  image: "/images/hero.jpg",
  imageAlt: "Athlete competing on an Olympic sport climbing wall",
  href: "/news/index",
};

export const TOP_NEWS_CARDS: TopNewsCard[] = [
  {
    id: "top-1",
    category: "NEWS",
    title: "Komazawa Olympic Park the destination for Climbing’s return to Tokyo",
    date: "07 DECEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "boulder",
    href: "/news/index",
  },
  {
    id: "top-2",
    category: "NEWS",
    title: "World Climbing Summit looks ahead to 2040",
    date: "27 NOVEMBER 2026",
    image: "/images/news-2.jpg",
    accent: "purple",
    href: "/news/index",
  },
  {
    id: "top-3",
    category: "NEWS",
    title: "World Climbing Summit opens with 20 years of stories",
    date: "26 NOVEMBER 2026",
    image: "/images/news-3.jpg",
    accent: "purple",
    href: "/news/index",
  },
];

export interface VideoItem {
  id: string;
  title: string;
  date: string;
  duration: string;
  category: string;
  image: string;
}

export const VIDEOS_DATA: VideoItem[] = [
  {
    id: "vid-1",
    title: "SEASON FINALE! Japan takes another win in dramatic Boulder decider",
    date: "09 NOVEMBER 2026",
    duration: "04:18",
    category: "BOULDER",
    image: "/images/video-1.jpg",
  },
  {
    id: "vid-2",
    title: "WORLD RECORD PACE! Lightning fast runs at Speed Finals Chongqing",
    date: "04 NOVEMBER 2026",
    duration: "02:45",
    category: "SPEED",
    image: "/images/video-2.jpg",
  },
  {
    id: "vid-3",
    title: "ALL THE WAY TO THE TOP: Unstoppable Lead finals highlight reel",
    date: "28 OCTOBER 2026",
    duration: "05:12",
    category: "LEAD",
    image: "/images/video-3.jpg",
  },
  {
    id: "vid-4",
    title: "CHAMPIONS CROWNED: Podium moments & emotional celebrations in Seoul",
    date: "21 OCTOBER 2026",
    duration: "03:36",
    category: "HIGHLIGHTS",
    image: "/images/video-4.jpg",
  },
  {
    id: "vid-5",
    title: "INSIDE THE ISOLATION ZONE: Preparing for the final Boulder problem",
    date: "14 OCTOBER 2026",
    duration: "06:04",
    category: "BEHIND THE SCENES",
    image: "/images/news-1.jpg",
  },
  {
    id: "vid-6",
    title: "ROUTE SETTING MASTERCLASS: Building volumes for the 2026 Grand Final",
    date: "08 OCTOBER 2026",
    duration: "07:20",
    category: "FEATURE",
    image: "/images/calendar-bg.jpg",
  },
];

export interface CalendarEvent {
  id: string;
  days: string;
  monthYear: string;
  disciplines: ("BOULDER" | "LEAD" | "SPEED")[];
  title: string;
  location: string;
}

export const SEASON_HEADER = {
  title: "SEASON 2026",
  cta: "VIEW FULL CALENDAR",
  backgroundImage: "/images/calendar-bg.jpg",
};

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "ev-1",
    days: "03-04",
    monthYear: "APR 2027",
    disciplines: ["BOULDER"],
    title: "World Climbing Europe Youth Series Lleida 2027",
    location: "Lleida, Spain",
  },
  {
    id: "ev-2",
    days: "10-12",
    monthYear: "APR 2027",
    disciplines: ["BOULDER", "SPEED"],
    title: "World Climbing Series Keqiao 2027",
    location: "Keqiao, China",
  },
  {
    id: "ev-3",
    days: "17-19",
    monthYear: "APR 2027",
    disciplines: ["LEAD", "SPEED"],
    title: "World Climbing Series Wujiang 2027",
    location: "Wujiang, China",
  },
  {
    id: "ev-4",
    days: "01-03",
    monthYear: "MAY 2027",
    disciplines: ["BOULDER"],
    title: "World Climbing Series Salt Lake City 2027",
    location: "Salt Lake City, USA",
  },
  {
    id: "ev-5",
    days: "15-17",
    monthYear: "MAY 2027",
    disciplines: ["BOULDER", "LEAD"],
    title: "World Climbing Series Prague 2027",
    location: "Prague, Czechia",
  },
  {
    id: "ev-6",
    days: "29-31",
    monthYear: "MAY 2027",
    disciplines: ["BOULDER", "LEAD", "SPEED"],
    title: "World Climbing Series Innsbruck 2027",
    location: "Innsbruck, Austria",
  },
  {
    id: "ev-7",
    days: "11-13",
    monthYear: "JUN 2027",
    disciplines: ["SPEED"],
    title: "World Climbing Europe Cup Mezzolombardo 2027",
    location: "Mezzolombardo, Italy",
  },
];

export interface AthleteLeader {
  id: string;
  genderLabel: "MEN'S" | "WOMEN'S";
  discipline: "Boulder" | "Lead" | "Speed";
  disciplineTone: "boulder" | "lead" | "speed";
  firstName: string;
  lastName: string;
  noc: string;
  flagColors: { bg: string; type: "jpn" | "gbr" | "usa" | "chn" };
  image: string;
  ctaLabel: string;
}

/**
 * Ordered column-first to match World Climbing's 3-col x 2-row grid:
 * Col 1: Boulder (Men / Women), Col 2: Lead (Men / Women), Col 3: Speed (Men / Women)
 */
export const TOP_ATHLETES: AthleteLeader[] = [
  {
    id: "ath-1",
    genderLabel: "MEN'S",
    discipline: "Boulder",
    disciplineTone: "boulder",
    firstName: "SORATO",
    lastName: "ANRAKU",
    noc: "JPN",
    flagColors: { bg: "#ffffff", type: "jpn" },
    image: "/images/athlete-1.jpg",
    ctaLabel: "FULL MEN'S BOULDER RANKING",
  },
  {
    id: "ath-2",
    genderLabel: "WOMEN'S",
    discipline: "Boulder",
    disciplineTone: "boulder",
    firstName: "ERIN",
    lastName: "MCNEICE",
    noc: "GBR",
    flagColors: { bg: "#012169", type: "gbr" },
    image: "/images/athlete-2.jpg",
    ctaLabel: "FULL WOMEN'S BOULDER RANKING",
  },
  {
    id: "ath-3",
    genderLabel: "MEN'S",
    discipline: "Lead",
    disciplineTone: "lead",
    firstName: "NEO",
    lastName: "SUZUKI",
    noc: "JPN",
    flagColors: { bg: "#ffffff", type: "jpn" },
    image: "/images/athlete-3.jpg",
    ctaLabel: "FULL MEN'S LEAD RANKING",
  },
  {
    id: "ath-4",
    genderLabel: "WOMEN'S",
    discipline: "Lead",
    disciplineTone: "lead",
    firstName: "ANNIE",
    lastName: "SANDERS",
    noc: "USA",
    flagColors: { bg: "#0a3161", type: "usa" },
    image: "/images/athlete-4.jpg",
    ctaLabel: "FULL WOMEN'S LEAD RANKING",
  },
  {
    id: "ath-5",
    genderLabel: "MEN'S",
    discipline: "Speed",
    disciplineTone: "speed",
    firstName: "YICHENG",
    lastName: "ZHAO",
    noc: "CHN",
    flagColors: { bg: "#de2910", type: "chn" },
    image: "/images/athlete-5.jpg",
    ctaLabel: "FULL MEN'S SPEED RANKING",
  },
  {
    id: "ath-6",
    genderLabel: "WOMEN'S",
    discipline: "Speed",
    disciplineTone: "speed",
    firstName: "EMMA",
    lastName: "HUNT",
    noc: "USA",
    flagColors: { bg: "#0a3161", type: "usa" },
    image: "/images/athlete-6.jpg",
    ctaLabel: "FULL WOMEN'S SPEED RANKING",
  },
];

export interface SocialPost {
  id: string;
  handle: string;
  location: string;
  image: string;
  likes: string;
  caption: string;
  timeAgo: string;
}

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: "soc-1",
    handle: "worldclimbing",
    location: "Brisbane 2032 Olympic Update",
    image: "/images/hero.jpg",
    likes: "18,420",
    caption:
      "Climbing remains one of nine sports under consideration for Brisbane 2032! A huge milestone for our global community.",
    timeAgo: "2 DAYS AGO",
  },
  {
    id: "soc-2",
    handle: "worldclimbing",
    location: "Komazawa Olympic Park, Tokyo",
    image: "/images/video-1.jpg",
    likes: "24,915",
    caption:
      "Flying into the off-season with some of the biggest dynos from the 2026 Boulder circuit. Which send was your favorite?",
    timeAgo: "5 DAYS AGO",
  },
  {
    id: "soc-3",
    handle: "worldclimbing",
    location: "Chongqing Speed Finals",
    image: "/images/video-2.jpg",
    likes: "31,040",
    caption:
      "Blink and you’ll miss it. Under 5 seconds to the buzzer in front of a packed crowd!",
    timeAgo: "1 WEEK AGO",
  },
  {
    id: "soc-4",
    handle: "worldclimbing",
    location: "World Climbing Summit 2026",
    image: "/images/video-4.jpg",
    likes: "15,782",
    caption:
      "Celebrating 20 years of stories, champions, and the road toward 2040 with federations from around the world.",
    timeAgo: "2 WEEKS AGO",
  },
  {
    id: "soc-5",
    handle: "worldclimbing",
    location: "Lead World Cup Series",
    image: "/images/video-3.jpg",
    likes: "21,310",
    caption:
      "Pure endurance on the final headwall. Clipping the chains under stadium lights never gets old.",
    timeAgo: "3 WEEKS AGO",
  },
];

export interface SplitNewsCard {
  id: string;
  category: string;
  title: string;
  date: string;
  image: string;
  accent: AccentTone;
}

export const CONVERSATIONS_DATA: SplitNewsCard[] = [
  {
    id: "conv-1",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... ERIK NOYA CARDONA",
    date: "19 AUGUST 2026",
    image: "/images/video-2.jpg",
    accent: "speed",
  },
  {
    id: "conv-2",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... ALEKSANDRA MIROSŁAW",
    date: "03 MARCH 2026",
    image: "/images/video-4.jpg",
    accent: "speed",
  },
  {
    id: "conv-3",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... AFRAA MOHAMMAD",
    date: "21 JUNE 2025",
    image: "/images/news-2.jpg",
    accent: "purple",
  },
];

export const WORLD_NEWS_DATA: SplitNewsCard[] = [
  {
    id: "wn-1",
    category: "NEWS",
    title: "World Climbing supports development in emerging climbing nations",
    date: "23 NOVEMBER 2026",
    image: "/images/news-3.jpg",
    accent: "purple",
  },
  {
    id: "wn-2",
    category: "NEWS",
    title: "World Climbing Europe holds 19th Plenary Assembly in Turin",
    date: "20 NOVEMBER 2026",
    image: "/images/news-2.jpg",
    accent: "purple",
  },
  {
    id: "wn-3",
    category: "NEWS",
    title: "IOC President Kirsty Coventry visits Climbing headquarters",
    date: "02 NOVEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "purple",
  },
];

export interface PhotoGallery {
  id: string;
  title: string;
  photoCount: string;
  image: string;
}

export const PHOTO_GALLERIES: PhotoGallery[] = [
  {
    id: "gal-1",
    title: "World Climbing Series Chongqing 2026 | Relays",
    photoCount: "40 photos",
    image: "/images/video-1.jpg",
  },
  {
    id: "gal-2",
    title: "World Climbing Series Chongqing 2026 | Speed",
    photoCount: "40 photos",
    image: "/images/video-2.jpg",
  },
  {
    id: "gal-3",
    title: "World Climbing Series Guiyang 2026 | Relays",
    photoCount: "40 photos",
    image: "/images/video-3.jpg",
  },
  {
    id: "gal-4",
    title: "World Climbing Championships Seoul 2026 | Finals",
    photoCount: "56 photos",
    image: "/images/video-4.jpg",
  },
  {
    id: "gal-5",
    title: "World Climbing Summit 2026 | Opening Night",
    photoCount: "32 photos",
    image: "/images/news-3.jpg",
  },
];

export const PARTNERS_LIST = [
  { name: "EP CLIMBING", tagline: "WALLS & HOLDS" },
  { name: "KAILAS", tagline: "OUTDOOR GEAR" },
  { name: "PERFECT DESCENT", tagline: "AUTO BELAYS" },
  { name: "TRANGO", tagline: "CLIMBING" },
  { name: "KILTER", tagline: "GRIPS" },
  { name: "EUROHOLDS", tagline: "VOLUMES" },
  { name: "VIBRAM", tagline: "SOLES" },
  { name: "TRUESPEED", tagline: "TIMING" },
];

export interface FooterColumn {
  title: string;
  href?: string;
  links?: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "ABOUT WORLD CLIMBING",
    links: [
      { label: "GENERAL ASSEMBLY", href: "/general-assembly/26-trn/index" },
      { label: "CLIMBING SUMMIT", href: "/ifsc/index" },
      { label: "ANNUAL REPORTS", href: "/ifsc/index" },
    ],
  },
  {
    title: "COUNCILS",
    links: [
      { label: "AFRICA", href: "/national-federations/index" },
      { label: "ASIA", href: "/national-federations/index" },
      { label: "EUROPE", href: "/national-federations/index" },
      { label: "OCEANIA", href: "/national-federations/index" },
      { label: "PAN AMERICA", href: "/national-federations/index" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "ANTI-DOPING", href: "/anti-doping/ad-index" },
      { label: "ATHLETES", href: "/rankings/world" },
      { label: "ATHLETE HEALTH", href: "/integrity/index" },
      { label: "COMPETITIONS", href: "/calendar/index" },
      { label: "FINANCES", href: "/structure/index" },
      { label: "LOCS", href: "/development/index" },
      { label: "NATIONAL FEDERATIONS", href: "/national-federations/index" },
      { label: "OFFICIALS", href: "/commissions/index" },
    ],
  },
  { title: "SUSTAINABILITY", href: "/development/index" },
  { title: "SAFEGUARDING", href: "/integrity/index" },
  { title: "SOCIAL RESPONSIBILITY", href: "/development/index" },
  { title: "MEDIA", href: "/videos/index" },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "CONTACTS", href: "/ifsc/index" },
  { label: "TERMS & CONDITIONS", href: "/integrity/index" },
  { label: "PRIVACY POLICY", href: "/integrity/index" },
  { label: "COOKIES", href: "/integrity/index" },
];
