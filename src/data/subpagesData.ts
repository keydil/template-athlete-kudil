export interface CalendarDetailEvent {
  id: string;
  season: number;
  monthIndex: number; // 0 = Jan, 11 = Dec
  monthLabel: string;
  days: string;
  monthYear: string;
  discipline: "BOULDER" | "LEAD" | "SPEED" | "ALL-DISCIPLINES" | "BOULDER & LEAD" | "PARA CLIMBING";
  disciplineTone: "boulder" | "lead" | "speed" | "purple";
  title: string;
  location: string;
  region: "World" | "Africa" | "Asia" | "Europe" | "Oceania" | "Pan-America";
  age: "Open" | "Youth";
  organiser: "World Climbing" | "Other";
  infoSheet: string;
  registrationStatus: string;
}

export const CALENDAR_ARCHIVE: CalendarDetailEvent[] = [
  {
    id: "cal-1",
    season: 2026,
    monthIndex: 1,
    monthLabel: "February 2026",
    days: "14 - 15",
    monthYear: "FEB 2026",
    discipline: "SPEED",
    disciplineTone: "speed",
    title: "World Climbing Europe Cup Lubin 2026",
    location: "Lubin, Poland",
    region: "Europe",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Official Technical Delegate & Route Schedule PDF",
    registrationStatus: "Closed · 142 athletes registered",
  },
  {
    id: "cal-2",
    season: 2026,
    monthIndex: 2,
    monthLabel: "March 2026",
    days: "20 - 22",
    monthYear: "MAR 2026",
    discipline: "BOULDER",
    disciplineTone: "boulder",
    title: "World Climbing Pan-American Youth Championship Santiago 2026",
    location: "Santiago, Chile",
    region: "Pan-America",
    age: "Youth",
    organiser: "World Climbing",
    infoSheet: "Youth Qualification & Format Bulletin",
    registrationStatus: "Closed · 218 athletes registered",
  },
  {
    id: "cal-3",
    season: 2026,
    monthIndex: 3,
    monthLabel: "April 2026",
    days: "10 - 12",
    monthYear: "APR 2026",
    discipline: "BOULDER",
    disciplineTone: "boulder",
    title: "World Climbing Series Keqiao 2026",
    location: "Keqiao, China",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "World Series Opening Stop · Event Info Sheet",
    registrationStatus: "Completed · Results Published",
  },
  {
    id: "cal-4",
    season: 2026,
    monthIndex: 3,
    monthLabel: "April 2026",
    days: "17 - 19",
    monthYear: "APR 2026",
    discipline: "LEAD",
    disciplineTone: "lead",
    title: "World Climbing Series Wujiang 2026",
    location: "Wujiang, China",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Lead & Speed Finals Broadcast & Venue Info",
    registrationStatus: "Completed · Results Published",
  },
  {
    id: "cal-5",
    season: 2026,
    monthIndex: 4,
    monthLabel: "May 2026",
    days: "01 - 03",
    monthYear: "MAY 2026",
    discipline: "BOULDER",
    disciplineTone: "boulder",
    title: "World Climbing Series Salt Lake City 2026",
    location: "Salt Lake City, USA",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Pioneer Park Venue Map & Schedule",
    registrationStatus: "Completed · Results Published",
  },
  {
    id: "cal-6",
    season: 2026,
    monthIndex: 4,
    monthLabel: "May 2026",
    days: "15 - 17",
    monthYear: "MAY 2026",
    discipline: "BOULDER & LEAD",
    disciplineTone: "purple",
    title: "World Climbing Series Prague 2026",
    location: "Prague, Czechia",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Letna Plain Outdoor Wall Specifications",
    registrationStatus: "Completed · Results Published",
  },
  {
    id: "cal-7",
    season: 2026,
    monthIndex: 5,
    monthLabel: "June 2026",
    days: "24 - 28",
    monthYear: "JUN 2026",
    discipline: "ALL-DISCIPLINES",
    disciplineTone: "purple",
    title: "World Climbing Series Innsbruck 2026",
    location: "Innsbruck, Austria",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Kletterzentrum Innsbruck Multi-Discipline Guide",
    registrationStatus: "Completed · 410 athletes competed",
  },
  {
    id: "cal-8",
    season: 2026,
    monthIndex: 6,
    monthLabel: "July 2026",
    days: "10 - 12",
    monthYear: "JUL 2026",
    discipline: "LEAD",
    disciplineTone: "lead",
    title: "World Climbing Series Chamonix 2026",
    location: "Chamonix, France",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Place du Mont-Blanc Night Finals Info",
    registrationStatus: "Completed · Results Published",
  },
  {
    id: "cal-9",
    season: 2026,
    monthIndex: 7,
    monthLabel: "August 2026",
    days: "21 - 23",
    monthYear: "AUG 2026",
    discipline: "PARA CLIMBING",
    disciplineTone: "purple",
    title: "World Climbing Para Series Villars 2026",
    location: "Villars, Switzerland",
    region: "Europe",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Para Classification & Competition Schedule",
    registrationStatus: "Open for National Federations",
  },
  {
    id: "cal-10",
    season: 2026,
    monthIndex: 8,
    monthLabel: "September 2026",
    days: "18 - 22",
    monthYear: "SEP 2026",
    discipline: "ALL-DISCIPLINES",
    disciplineTone: "purple",
    title: "World Climbing Championships Seoul 2026",
    location: "Seoul, South Korea",
    region: "Asia",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "KSPO Dome Championship Technical Handbook",
    registrationStatus: "Open · Deadline 31 Aug 2026",
  },
  {
    id: "cal-11",
    season: 2026,
    monthIndex: 9,
    monthLabel: "October 2026",
    days: "09 - 11",
    monthYear: "OCT 2026",
    discipline: "SPEED",
    disciplineTone: "speed",
    title: "World Climbing Series Chongqing 2026 | Finals",
    location: "Chongqing, China",
    region: "Asia",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Speed & Relays Finals Technical Sheet",
    registrationStatus: "Open · Quota Invitation Only",
  },
  {
    id: "cal-12",
    season: 2026,
    monthIndex: 10,
    monthLabel: "November 2026",
    days: "06 - 08",
    monthYear: "NOV 2026",
    discipline: "BOULDER",
    disciplineTone: "boulder",
    title: "World Climbing Oceania Open Sydney 2026",
    location: "Sydney, Australia",
    region: "Oceania",
    age: "Open",
    organiser: "Other",
    infoSheet: "Continental Qualifier Event Guide",
    registrationStatus: "Open · Registrations Available",
  },
  {
    id: "cal-13",
    season: 2026,
    monthIndex: 11,
    monthLabel: "December 2026",
    days: "04 - 06",
    monthYear: "DEC 2026",
    discipline: "LEAD",
    disciplineTone: "lead",
    title: "World Climbing Africa Continental Cup Cape Town 2026",
    location: "Cape Town, South Africa",
    region: "Africa",
    age: "Youth",
    organiser: "Other",
    infoSheet: "Africa Youth & Open Development Cup Sheet",
    registrationStatus: "Open · Registrations Available",
  },
  {
    id: "cal-14",
    season: 2027,
    monthIndex: 3,
    monthLabel: "April 2027",
    days: "03 - 04",
    monthYear: "APR 2027",
    discipline: "BOULDER",
    disciplineTone: "boulder",
    title: "World Climbing Europe Youth Series Lleida 2027",
    location: "Lleida, Spain",
    region: "Europe",
    age: "Youth",
    organiser: "World Climbing",
    infoSheet: "2027 Youth Season Opening Info Sheet",
    registrationStatus: "Opens Jan 2027",
  },
  {
    id: "cal-15",
    season: 2027,
    monthIndex: 3,
    monthLabel: "April 2027",
    days: "10 - 12",
    monthYear: "APR 2027",
    discipline: "SPEED",
    disciplineTone: "speed",
    title: "World Climbing Series Keqiao 2027",
    location: "Keqiao, China",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "2027 World Series Kickoff Bulletin",
    registrationStatus: "Opens Feb 2027",
  },
  {
    id: "cal-16",
    season: 2027,
    monthIndex: 4,
    monthLabel: "May 2027",
    days: "15 - 17",
    monthYear: "MAY 2027",
    discipline: "ALL-DISCIPLINES",
    disciplineTone: "purple",
    title: "World Climbing Series Prague 2027",
    location: "Prague, Czechia",
    region: "World",
    age: "Open",
    organiser: "World Climbing",
    infoSheet: "Preliminary Venue & Dates Notice",
    registrationStatus: "Opens Mar 2027",
  },
];

export interface RankingEntry {
  rank: number;
  firstName: string;
  lastName: string;
  noc: string;
  flagType: "jpn" | "gbr" | "usa" | "chn" | "fra" | "aut" | "slo" | "kor" | "ita" | "pol";
  points: number;
  image?: string;
}

type DisciplineKey = "boulder" | "lead" | "speed";
type GenderKey = "women" | "men";

export const RANKINGS_DATA: Record<DisciplineKey, Record<GenderKey, RankingEntry[]>> = {
  boulder: {
    women: [
      { rank: 1, firstName: "ERIN", lastName: "MCNEICE", noc: "GBR", flagType: "gbr", points: 4865, image: "/images/athlete-2.jpg" },
      { rank: 2, firstName: "ANNIE", lastName: "SANDERS", noc: "USA", flagType: "usa", points: 4410, image: "/images/athlete-4.jpg" },
      { rank: 3, firstName: "ORIANE", lastName: "BERTONE", noc: "FRA", flagType: "fra", points: 4195, image: "/images/athlete-6.jpg" },
      { rank: 4, firstName: "JANJA", lastName: "GARNBRET", noc: "SLO", flagType: "slo", points: 3980 },
      { rank: 5, firstName: "MIHO", lastName: "NONAKA", noc: "JPN", flagType: "jpn", points: 3610 },
      { rank: 6, firstName: "NATALIA", lastName: "GROSSMAN", noc: "USA", flagType: "usa", points: 3420 },
      { rank: 7, firstName: "MAO", lastName: "NAKAMURA", noc: "JPN", flagType: "jpn", points: 3185 },
      { rank: 8, firstName: "CAMILLA", lastName: "MORONI", noc: "ITA", flagType: "ita", points: 2940 },
      { rank: 9, firstName: "JESSICA", lastName: "PILZ", noc: "AUT", flagType: "aut", points: 2790 },
      { rank: 10, firstName: "CHAEHYUN", lastName: "SEO", noc: "KOR", flagType: "kor", points: 2630 },
    ],
    men: [
      { rank: 1, firstName: "SORATO", lastName: "ANRAKU", noc: "JPN", flagType: "jpn", points: 5120, image: "/images/athlete-1.jpg" },
      { rank: 2, firstName: "MEJDI", lastName: "SCHALCK", noc: "FRA", flagType: "fra", points: 4540, image: "/images/athlete-3.jpg" },
      { rank: 3, firstName: "TOMOA", lastName: "NARASAKI", noc: "JPN", flagType: "jpn", points: 4215, image: "/images/athlete-5.jpg" },
      { rank: 4, firstName: "TOBY", lastName: "ROBERTS", noc: "GBR", flagType: "gbr", points: 3890 },
      { rank: 5, firstName: "DOHYYUN", lastName: "LEE", noc: "KOR", flagType: "kor", points: 3640 },
      { rank: 6, firstName: "COLIN", lastName: "DUFFY", noc: "USA", flagType: "usa", points: 3395 },
      { rank: 7, firstName: "SAM", lastName: "AVEZOU", noc: "FRA", flagType: "fra", points: 3120 },
      { rank: 8, firstName: "JAKOB", lastName: "SCHUBERT", noc: "AUT", flagType: "aut", points: 2910 },
      { rank: 9, firstName: "YOSHIYUKI", lastName: "OGATA", noc: "JPN", flagType: "jpn", points: 2750 },
      { rank: 10, firstName: "PAUL", lastName: "JENFT", noc: "FRA", flagType: "fra", points: 2595 },
    ],
  },
  lead: {
    women: [
      { rank: 1, firstName: "ANNIE", lastName: "SANDERS", noc: "USA", flagType: "usa", points: 4920, image: "/images/athlete-4.jpg" },
      { rank: 2, firstName: "ERIN", lastName: "MCNEICE", noc: "GBR", flagType: "gbr", points: 4615, image: "/images/athlete-2.jpg" },
      { rank: 3, firstName: "JESSICA", lastName: "PILZ", noc: "AUT", flagType: "aut", points: 4290, image: "/images/athlete-6.jpg" },
      { rank: 4, firstName: "AI", lastName: "MORI", noc: "JPN", flagType: "jpn", points: 4050 },
      { rank: 5, firstName: "CHAEHYUN", lastName: "SEO", noc: "KOR", flagType: "kor", points: 3820 },
      { rank: 6, firstName: "LAURA", lastName: "ROGORA", noc: "ITA", flagType: "ita", points: 3560 },
      { rank: 7, firstName: "JANJA", lastName: "GARNBRET", noc: "SLO", flagType: "slo", points: 3410 },
      { rank: 8, firstName: "BROOKE", lastName: "RABOUTOU", noc: "USA", flagType: "usa", points: 3190 },
      { rank: 9, firstName: "MIA", lastName: "KRAMPL", noc: "SLO", flagType: "slo", points: 2975 },
      { rank: 10, firstName: "NATSUKI", lastName: "TANII", noc: "JPN", flagType: "jpn", points: 2780 },
    ],
    men: [
      { rank: 1, firstName: "NEO", lastName: "SUZUKI", noc: "JPN", flagType: "jpn", points: 4980, image: "/images/athlete-3.jpg" },
      { rank: 2, firstName: "SORATO", lastName: "ANRAKU", noc: "JPN", flagType: "jpn", points: 4725, image: "/images/athlete-1.jpg" },
      { rank: 3, firstName: "TOBY", lastName: "ROBERTS", noc: "GBR", flagType: "gbr", points: 4380, image: "/images/athlete-5.jpg" },
      { rank: 4, firstName: "JAKOB", lastName: "SCHUBERT", noc: "AUT", flagType: "aut", points: 4090 },
      { rank: 5, firstName: "SHION", lastName: "OMATA", noc: "JPN", flagType: "jpn", points: 3760 },
      { rank: 6, firstName: "COLIN", lastName: "DUFFY", noc: "USA", flagType: "usa", points: 3510 },
      { rank: 7, firstName: "LUKA", lastName: "POTOCAR", noc: "SLO", flagType: "slo", points: 3290 },
      { rank: 8, firstName: "ALBERTO", lastName: "GINES LOPEZ", noc: "ITA", flagType: "ita", points: 3040 },
      { rank: 9, firstName: "SATONE", lastName: "YOSHIDA", noc: "JPN", flagType: "jpn", points: 2860 },
      { rank: 10, firstName: "MAX", lastName: "BERTONE", noc: "FRA", flagType: "fra", points: 2645 },
    ],
  },
  speed: {
    women: [
      { rank: 1, firstName: "EMMA", lastName: "HUNT", noc: "USA", flagType: "usa", points: 5040, image: "/images/athlete-6.jpg" },
      { rank: 2, firstName: "ALEKSANDRA", lastName: "MIROSŁAW", noc: "POL", flagType: "pol", points: 4820, image: "/images/athlete-2.jpg" },
      { rank: 3, firstName: "LIJUAN", lastName: "DENG", noc: "CHN", flagType: "chn", points: 4510, image: "/images/athlete-4.jpg" },
      { rank: 4, firstName: "NATALIA", lastName: "KALUCKA", noc: "POL", flagType: "pol", points: 4160 },
      { rank: 5, firstName: "YAFEI", lastName: "ZHOU", noc: "CHN", flagType: "chn", points: 3910 },
      { rank: 6, firstName: "BEATRICE", lastName: "COLLI", noc: "ITA", flagType: "ita", points: 3640 },
      { rank: 7, firstName: "CAPUCINE", lastName: "VIGLIONE", noc: "FRA", flagType: "fra", points: 3420 },
      { rank: 8, firstName: "JIMIN", lastName: "JEONG", noc: "KOR", flagType: "kor", points: 3190 },
      { rank: 9, firstName: "SHAOQIN", lastName: "ZHANG", noc: "CHN", flagType: "chn", points: 2980 },
      { rank: 10, firstName: "PIPER", lastName: "KELLY", noc: "USA", flagType: "usa", points: 2740 },
    ],
    men: [
      { rank: 1, firstName: "YICHENG", lastName: "ZHAO", noc: "CHN", flagType: "chn", points: 5190, image: "/images/athlete-5.jpg" },
      { rank: 2, firstName: "SAMUEL", lastName: "WATSON", noc: "USA", flagType: "usa", points: 4895, image: "/images/athlete-1.jpg" },
      { rank: 3, firstName: "MATTEO", lastName: "ZURLONI", noc: "ITA", flagType: "ita", points: 4460, image: "/images/athlete-3.jpg" },
      { rank: 4, firstName: "PENG", lastName: "WU", noc: "CHN", flagType: "chn", points: 4180 },
      { rank: 5, firstName: "JIANGUO", lastName: "LONG", noc: "CHN", flagType: "chn", points: 3920 },
      { rank: 6, firstName: "ZACH", lastName: "HAMMER", noc: "USA", flagType: "usa", points: 3680 },
      { rank: 7, firstName: "BASSA", lastName: "MAWEM", noc: "FRA", flagType: "fra", points: 3410 },
      { rank: 8, firstName: "RYO", lastName: "OMASA", noc: "JPN", flagType: "jpn", points: 3175 },
      { rank: 9, firstName: "SHIN", lastName: "EUN-CHEOL", noc: "KOR", flagType: "kor", points: 2940 },
      { rank: 10, firstName: "ERIK", lastName: "NOYA CARDONA", noc: "ITA", flagType: "ita", points: 2710 },
    ],
  },
};

export interface TeamRankingEntry {
  rank: number;
  nation: string;
  noc: string;
  flagType: RankingEntry["flagType"];
  boulderPts: number;
  leadPts: number;
  speedPts: number;
  total: number;
}

export const TEAM_RANKINGS: TeamRankingEntry[] = [
  { rank: 1, nation: "JAPAN", noc: "JPN", flagType: "jpn", boulderPts: 14210, leadPts: 13840, speedPts: 6420, total: 34470 },
  { rank: 2, nation: "UNITED STATES", noc: "USA", flagType: "usa", boulderPts: 11890, leadPts: 11240, speedPts: 10980, total: 34110 },
  { rank: 3, nation: "CHINA", noc: "CHN", flagType: "chn", boulderPts: 7420, leadPts: 7190, speedPts: 15840, total: 30450 },
  { rank: 4, nation: "FRANCE", noc: "FRA", flagType: "fra", boulderPts: 12110, leadPts: 9840, speedPts: 6810, total: 28760 },
  { rank: 5, nation: "GREAT BRITAIN", noc: "GBR", flagType: "gbr", boulderPts: 10450, leadPts: 9630, speedPts: 3120, total: 23200 },
  { rank: 6, nation: "ITALY", noc: "ITA", flagType: "ita", boulderPts: 6810, leadPts: 7890, speedPts: 8140, total: 22840 },
  { rank: 7, nation: "SOUTH KOREA", noc: "KOR", flagType: "kor", boulderPts: 7920, leadPts: 7640, speedPts: 6180, total: 21740 },
  { rank: 8, nation: "AUSTRIA", noc: "AUT", flagType: "aut", boulderPts: 7410, leadPts: 9120, speedPts: 2450, total: 18980 },
];

export interface ArchiveVideoItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  duration: string;
  category: string;
  image: string;
}

export const VIDEOS_ARCHIVE: ArchiveVideoItem[] = [
  {
    id: "va-1",
    title: "SEASON FINALE! Japan takes another win in dramatic Boulder decider",
    summary:
      "Relive the breathless final round of the 2026 Boulder season where every top came down to the final seconds under arena lights.",
    date: "09 NOVEMBER 2026",
    duration: "04:18",
    category: "BOULDER",
    image: "/images/video-1.jpg",
  },
  {
    id: "va-2",
    title: "WORLD RECORD PACE! Lightning fast runs at Speed Finals Chongqing",
    summary: "Sub-5 second duels electrify the crowd during Chongqing Speed Finals.",
    date: "04 NOVEMBER 2026",
    duration: "02:45",
    category: "SPEED",
    image: "/images/video-2.jpg",
  },
  {
    id: "va-3",
    title: "ALL THE WAY TO THE TOP: Unstoppable Lead finals highlight reel",
    summary: "Pure endurance and precision footwork high on the overhanging headwall.",
    date: "28 OCTOBER 2026",
    duration: "05:12",
    category: "LEAD",
    image: "/images/video-3.jpg",
  },
  {
    id: "va-4",
    title: "CHAMPIONS CROWNED: Podium moments & emotional celebrations in Seoul",
    summary: "Gold medals, tears of joy, and unforgettable scenes from KSPO Dome.",
    date: "21 OCTOBER 2026",
    duration: "03:36",
    category: "HIGHLIGHTS",
    image: "/images/video-4.jpg",
  },
  {
    id: "va-5",
    title: "INSIDE THE ISOLATION ZONE: Preparing for the final Boulder problem",
    summary: "Behind closed doors with finalists before stepping onto the competition mats.",
    date: "14 OCTOBER 2026",
    duration: "06:04",
    category: "BEHIND THE SCENES",
    image: "/images/news-1.jpg",
  },
  {
    id: "va-6",
    title: "ROUTE SETTING MASTERCLASS: Building volumes for the 2026 Grand Final",
    summary: "Chief route setters explain the geometry behind modern World Cup problems.",
    date: "08 OCTOBER 2026",
    duration: "07:20",
    category: "FEATURE",
    image: "/images/calendar-bg.jpg",
  },
  {
    id: "va-7",
    title: "WORLD CLIMBING SUMMIT 2026: 20 Years of Global Stories",
    summary: "Keynote highlights and athlete panel reflections on climbing's Olympic era.",
    date: "01 OCTOBER 2026",
    duration: "08:15",
    category: "SUMMIT",
    image: "/images/news-3.jpg",
  },
  {
    id: "va-8",
    title: "ROAD TO LA28: Olympic Climbing venues and athlete reactions",
    summary: "Top athletes share their ambitions as preparations accelerate for Los Angeles 2028.",
    date: "24 SEPTEMBER 2026",
    duration: "04:52",
    category: "OLYMPICS",
    image: "/images/hero.jpg",
  },
  {
    id: "va-9",
    title: "ATHLETE VOICES: Balancing training, travel, and finals pressure",
    summary: "Candid sit-down conversations with World Ranking leaders mid-season.",
    date: "15 SEPTEMBER 2026",
    duration: "05:44",
    category: "INTERVIEW",
    image: "/images/news-2.jpg",
  },
];

export interface ArchivePhotoAlbum {
  id: string;
  title: string;
  date: string;
  photoCount: string;
  image: string;
  location: string;
}

export const PHOTO_ALBUMS_ARCHIVE: ArchivePhotoAlbum[] = [
  { id: "pa-1", title: "World Climbing Series Chongqing 2026 | Relays", date: "09 NOVEMBER 2026", photoCount: "40 photos", image: "/images/video-1.jpg", location: "Chongqing, China" },
  { id: "pa-2", title: "World Climbing Series Chongqing 2026 | Speed Finals", date: "04 NOVEMBER 2026", photoCount: "40 photos", image: "/images/video-2.jpg", location: "Chongqing, China" },
  { id: "pa-3", title: "World Climbing Series Guiyang 2026 | Lead Finals", date: "28 OCTOBER 2026", photoCount: "48 photos", image: "/images/video-3.jpg", location: "Guiyang, China" },
  { id: "pa-4", title: "World Climbing Championships Seoul 2026 | Podiums", date: "22 SEPTEMBER 2026", photoCount: "56 photos", image: "/images/video-4.jpg", location: "Seoul, South Korea" },
  { id: "pa-5", title: "World Climbing Summit 2026 | Opening Plenary", date: "26 NOVEMBER 2026", photoCount: "32 photos", image: "/images/news-3.jpg", location: "Turin, Italy" },
  { id: "pa-6", title: "Komazawa Olympic Park Showcase | Tokyo Return", date: "07 DECEMBER 2026", photoCount: "44 photos", image: "/images/news-1.jpg", location: "Tokyo, Japan" },
  { id: "pa-7", title: "Olympic Showcase Wall | Road to LA28 & Brisbane 2032", date: "16 DECEMBER 2026", photoCount: "38 photos", image: "/images/hero.jpg", location: "Los Angeles, USA" },
  { id: "pa-8", title: "Athlete Conversations & Media Day Portraits", date: "19 AUGUST 2026", photoCount: "29 photos", image: "/images/news-2.jpg", location: "Innsbruck, Austria" },
  { id: "pa-9", title: "Architecture of Modern Competition Walls", date: "12 AUGUST 2026", photoCount: "35 photos", image: "/images/calendar-bg.jpg", location: "Prague, Czechia" },
  { id: "pa-10", title: "World Climbing Series Innsbruck 2026 | Boulder Semi-Finals", date: "27 JUNE 2026", photoCount: "64 photos", image: "/images/video-1.jpg", location: "Innsbruck, Austria" },
  { id: "pa-11", title: "World Climbing Series Salt Lake City 2026 | Night Speed", date: "03 MAY 2026", photoCount: "52 photos", image: "/images/video-2.jpg", location: "Salt Lake City, USA" },
  { id: "pa-12", title: "World Climbing Series Chamonix 2026 | Alpine Lead", date: "12 JULY 2026", photoCount: "47 photos", image: "/images/video-3.jpg", location: "Chamonix, France" },
];

export interface ArchiveNewsItem {
  id: string;
  category: "NEWS" | "CONVERSATIONS" | "WORLD CLIMBING NEWS";
  title: string;
  excerpt: string;
  body: string[];
  date: string;
  image: string;
  accent: "boulder" | "lead" | "speed" | "purple";
}

export const NEWS_ARCHIVE: ArchiveNewsItem[] = [
  {
    id: "na-1",
    category: "NEWS",
    title: "Climbing one of nine sports still under Brisbane 2032 consideration",
    excerpt:
      "Sport Climbing continues its remarkable Olympic trajectory as Brisbane 2032 organisers confirm the shortlist of nine disciplines advancing in the programme review.",
    body: [
      "World Climbing welcomed the announcement that Sport Climbing remains among nine sports under active consideration for the Brisbane 2032 Olympic Games programme.",
      "Following sold-out arenas in Paris 2024 and the upcoming expansion to three separate medal events at Los Angeles 2028, global participation and broadcast reach have climbed to all-time highs.",
      "World Climbing leadership reaffirmed its commitment to working closely with the International Olympic Committee and Brisbane 2032 organising teams across sustainability, youth engagement, and Para Climbing inclusion.",
    ],
    date: "16 DECEMBER 2026",
    image: "/images/hero.jpg",
    accent: "boulder",
  },
  {
    id: "na-2",
    category: "NEWS",
    title: "Komazawa Olympic Park the destination for Climbing’s return to Tokyo",
    excerpt:
      "Tokyo's iconic Olympic park will host top international climbers next season with upgraded outdoor finals walls.",
    body: [
      "Komazawa Olympic Park has been officially confirmed as the host venue for World Climbing's highly anticipated return to Tokyo.",
      "Organisers unveiled plans for a state-of-the-art spectator bowl celebrating Japan's rich climbing heritage and deep talent pool across Boulder, Lead, and Speed.",
    ],
    date: "07 DECEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "boulder",
  },
  {
    id: "na-3",
    category: "WORLD CLIMBING NEWS",
    title: "World Climbing Summit looks ahead to 2040",
    excerpt:
      "Member federations, athletes, and partners aligned on the 2040 strategic roadmap for competitive climbing worldwide.",
    body: [
      "Delegates from over 85 national federations gathered at the World Climbing Summit to map out infrastructure, youth pathways, and digital broadcast innovations through 2040.",
      "Athlete representatives highlighted calendar sustainability and expanded continental circuits as top priorities for the next decade.",
    ],
    date: "27 NOVEMBER 2026",
    image: "/images/news-2.jpg",
    accent: "purple",
  },
  {
    id: "na-4",
    category: "WORLD CLIMBING NEWS",
    title: "World Climbing Summit opens with 20 years of stories",
    excerpt:
      "Founders, champions, and route setters kicked off the annual Summit celebrating two decades of rapid global growth.",
    body: [
      "The opening plenary reflected on twenty transformative years since the federation's founding, from early indoor cups to prime-time Olympic broadcasts.",
      "Special recognition awards honoured pioneering route setters, national federation leaders, and multi-discipline champions.",
    ],
    date: "26 NOVEMBER 2026",
    image: "/images/news-3.jpg",
    accent: "purple",
  },
  {
    id: "na-5",
    category: "WORLD CLIMBING NEWS",
    title: "World Climbing supports development in emerging climbing nations",
    excerpt:
      "New coaching grants and wall-building partnerships expand youth access across Africa, Asia, and Pan-America.",
    body: [
      "Through its Development Commission, World Climbing announced a new round of equipment and coach-education grants targeting emerging member federations.",
      "Workshops led by certified international route setters will run throughout 2027 across six regional hubs.",
    ],
    date: "23 NOVEMBER 2026",
    image: "/images/calendar-bg.jpg",
    accent: "lead",
  },
  {
    id: "na-6",
    category: "WORLD CLIMBING NEWS",
    title: "World Climbing Europe holds 19th Plenary Assembly in Turin",
    excerpt:
      "European councils confirmed the 2027 continental calendar and enhanced youth competition standards.",
    body: [
      "National federation leaders across Europe met in Turin for the 19th Plenary Assembly, ratifying an expanded Europe Cup and Youth Series calendar for 2027.",
    ],
    date: "20 NOVEMBER 2026",
    image: "/images/news-2.jpg",
    accent: "purple",
  },
  {
    id: "na-7",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... ERIK NOYA CARDONA",
    excerpt:
      "The Spanish Speed specialist reflects on shaving hundredths of a second and building mental composure under the lights.",
    body: [
      "In an in-depth sit-down, Erik Noya Cardona shares how micro-adjustments on the lower holds transformed his 2026 campaign.",
      "'Every run is a conversation with yourself on the start pad,' he explained. 'Once the beep sounds, instinct takes over.'",
    ],
    date: "19 AUGUST 2026",
    image: "/images/video-2.jpg",
    accent: "speed",
  },
  {
    id: "na-8",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... ALEKSANDRA MIROSŁAW",
    excerpt:
      "Olympic Speed champion Aleksandra Mirosław discusses longevity, discipline, and mentoring Poland's next generation.",
    body: [
      "Fresh off another dominant campaign on the 15-metre wall, Aleksandra Mirosław opens up about staying hungry after achieving every major title in the sport.",
    ],
    date: "03 MARCH 2026",
    image: "/images/video-4.jpg",
    accent: "speed",
  },
  {
    id: "na-9",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... AFRAA MOHAMMAD",
    excerpt:
      "Trailblazing climber Afraa Mohammad talks community building and inspiring young women across the region.",
    body: [
      "Afraa Mohammad shares her journey from discovering her first indoor gym to representing her nation on the international stage.",
    ],
    date: "21 JUNE 2025",
    image: "/images/video-3.jpg",
    accent: "purple",
  },
];

export interface DisciplineHubConfig {
  slug: string;
  title: string;
  heading: string;
  tone: "boulder" | "lead" | "speed" | "purple";
  rankingDiscipline: "boulder" | "lead" | "speed";
  leadParagraph: string;
  rules: string[];
}

export const DISCIPLINE_HUBS: Record<string, DisciplineHubConfig> = {
  boulder: {
    slug: "boulder",
    title: "BOULDER",
    heading: "Boulder",
    tone: "boulder",
    rankingDiscipline: "boulder",
    leadParagraph:
      "Boulder is the most explosive and creative discipline in Sport Climbing: athletes solve short, powerful, and technically intricate routes—called 'problems'—on 4.5-metre walls without ropes, protected by thick landing mats.",
    rules: [
      "Athletes compete on 4 problems in finals and semi-finals with a strict rotation clock (4 minutes in finals, 5 minutes in qualifications).",
      "Climbers cannot view the boulders before their round; route reading and rapid adaptation happen live on the wall.",
      "Scoring rewards reaching the Top hold (25 points) and Zone hold (10 points), with 0.1-point deductions per unsuccessful attempt.",
      "Dynamic coordination moves, delicate slabs, and steep sculptural volumes test strength, balance, and problem-solving equally.",
    ],
  },
  lead: {
    slug: "lead",
    title: "LEAD",
    heading: "Lead",
    tone: "lead",
    rankingDiscipline: "lead",
    leadParagraph:
      "Lead climbing is the ultimate test of endurance, composure, and precision. Athletes climb a towering 15-metre overhanging wall while clipping their rope into quickdraws on a single attempt within a 6-minute time limit.",
    rules: [
      "Athletes preview the route together for 6 minutes from the ground before returning to isolation.",
      "Each climber gets exactly one attempt; reaching the highest handhold—or clipping the final anchor for a Top—determines the score.",
      "Moving toward the next hold without controlling it earns a '+' half-point advantage to break ties.",
      "In case of equal height, previous round standings and climbing time serve as tiebreakers.",
    ],
  },
  speed: {
    slug: "speed",
    title: "SPEED",
    heading: "Speed",
    tone: "speed",
    rankingDiscipline: "speed",
    leadParagraph:
      "Speed is climbing's vertical sprint—a head-to-head knockout race up two identical, internationally standardised 15-metre walls set at a 5-degree overhang, where world records drop under 5 seconds.",
    rules: [
      "Every official Speed wall worldwide uses the exact same hold layout, allowing certified World Records to be set at any sanctioned event.",
      "Qualification ranks the top 16 athletes by their fastest single run across Lane A and Lane B.",
      "Finals unfold in thrilling head-to-head elimination brackets from Round of 16 to the Big Final for Gold.",
      "Electronic start pads and top touchpads measure times to the thousandth of a second, automatically detecting false starts under 0.100s.",
    ],
  },
  "para-climbing": {
    slug: "para-climbing",
    title: "PARA CLIMBING",
    heading: "Para Climbing",
    tone: "purple",
    rankingDiscipline: "lead",
    leadParagraph:
      "Para Climbing showcases extraordinary athletic mastery across sport classes for climbers with visual, limb, and neurological impairments—and will make its historic Paralympic Games debut at Los Angeles 2028.",
    rules: [
      "Competitions are conducted on top-rope Lead walls across internationally recognised sport classes (B1–B3, AL1–AL2, AU2–AU3, RP1–RP3).",
      "Athletes with visual impairments climb with real-time verbal guidance from a sighted caller positioned on the ground.",
      "All athletes complete two qualification routes followed by a single dramatic final route.",
      "Official classification panels ensure fair, transparent competition across every World Climbing Para Series stop.",
    ],
  },
};

export interface EditorialPageConfig {
  bannerTitle: string;
  subtitle: string;
  accent: "silver" | "purple" | "lead" | "boulder" | "speed";
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  sidebarTitle: string;
  sidebarBody: string;
  sidebarCta: { label: string; href: string };
}

export const EDITORIAL_PAGES: Record<string, EditorialPageConfig> = {
  "multi-sport": {
    bannerTitle: "MULTI-SPORT EVENTS",
    subtitle: "WORLD GAMES, CONTINENTAL GAMES & UNIVERSITY CHAMPIONSHIPS",
    accent: "purple",
    intro:
      "Beyond the Olympic and Paralympic Games, Sport Climbing shines at major multi-sport festivals worldwide—including The World Games, Pan American Games, Asian Games, European Games, and FISU World University Championships.",
    sections: [
      {
        heading: "THE WORLD GAMES",
        paragraphs: [
          "Sport Climbing has been a flagship crowd favourite at The World Games since Duisburg 2005, bringing together elite Boulder, Lead, and Speed athletes every four years.",
        ],
      },
      {
        heading: "CONTINENTAL & YOUTH GAMES",
        paragraphs: [
          "Regional multi-sport games play a vital role in Olympic qualification pathways and introduce millions of new spectators to competitive climbing.",
        ],
        bullets: [
          "Asian Games & Pan American Games direct Olympic quota opportunities",
          "European Championships & Youth Olympic Games showcase events",
          "FISU World University Sport Climbing Championships",
        ],
      },
    ],
    sidebarTitle: "NEXT MAJOR MULTI-SPORT STOP",
    sidebarBody: "Follow upcoming continental championships and multi-sport qualifiers in the official calendar.",
    sidebarCta: { label: "VIEW CALENDAR", href: "/calendar/index" },
  },
  "sport-equipment": {
    bannerTitle: "SPORT EQUIPMENT",
    subtitle: "CERTIFIED WALLS, HOLDS, AUTO-BELAYS & TIMING SYSTEMS",
    accent: "boulder",
    intro:
      "World Climbing establishes rigorous safety, geometric, and manufacturing standards for every piece of competition equipment—from 15-metre Speed walls and electronic timing pads to holds, macros, and auto-belay devices.",
    sections: [
      {
        heading: "OFFICIAL EQUIPMENT CATALOGUE",
        paragraphs: [
          "All World Climbing Series and Championship events exclusively utilise homologated walls, holds, and timing systems tested for athlete safety and consistent grip friction.",
        ],
        bullets: [
          "Homologated Speed Holds & 15m Wall Certification",
          "Certified Auto-Belay Systems & Annual Inspection Protocols",
          "Official Competition Timing & Start-Pad Sensors",
        ],
      },
    ],
    sidebarTitle: "PARTNER NETWORK",
    sidebarBody: "Discover our official global wall, hold, and equipment manufacturers supporting the circuit.",
    sidebarCta: { label: "EXPLORE EVENTS", href: "/calendar/index" },
  },
  development: {
    bannerTitle: "DEVELOPMENT",
    subtitle: "GROWING SPORT CLIMBING ACROSS EVERY CONTINENT",
    accent: "lead",
    intro:
      "World Climbing's Development Programme empowers emerging National Federations through route-setting clinics, coaching accreditation, judges education, and youth grassroots initiatives.",
    sections: [
      {
        heading: "GLOBAL EDUCATION PATHWAYS",
        paragraphs: [
          "Certified international instructors deliver hands-on regional courses to build self-sustaining local competition ecosystems across Africa, Asia, Oceania, and Pan-America.",
        ],
        bullets: [
          "International Route Setter & Jury President Certification",
          "Youth Grassroots & School Wall Grants",
          "Continental Federation Governance & Event Hosting Support",
        ],
      },
    ],
    sidebarTitle: "2026 DEVELOPMENT NEWS",
    sidebarBody: "Read the latest stories from World Climbing's global outreach and federation initiatives.",
    sidebarCta: { label: "READ NEWS", href: "/news/index" },
  },
  integrity: {
    bannerTitle: "INTEGRITY & SAFEGUARDING",
    subtitle: "FAIR PLAY, ATHLETE WELFARE & ETHICAL GOVERNANCE",
    accent: "silver",
    intro:
      "Protecting the physical and psychological well-being of every athlete, coach, and official is foundational to World Climbing. Our Integrity Unit oversees safeguarding, competition manipulation prevention, and ethical standards.",
    sections: [
      {
        heading: "CORE INTEGRITY PILLARS",
        paragraphs: [
          "Working alongside international sports integrity bodies, World Climbing maintains confidential reporting channels, mandatory safeguarding education, and independent disciplinary procedures.",
        ],
        bullets: [
          "Athlete Health & RED-S Screening Policy",
          "Safe Sport & Harassment-Free Event Environments",
          "Prevention of Competition Manipulation & Betting Integrity",
        ],
      },
    ],
    sidebarTitle: "ABOUT GOVERNANCE",
    sidebarBody: "Learn more about World Climbing's executive structure, commissions, and constitution.",
    sidebarCta: { label: "ABOUT US", href: "/ifsc/index" },
  },
  "anti-doping": {
    bannerTitle: "ANTI-DOPING",
    subtitle: "CLEAN SPORT & WADA CODE COMPLIANCE",
    accent: "speed",
    intro:
      "World Climbing is fully committed to Clean Sport in strict compliance with the World Anti-Doping Code, partnering with the International Testing Agency (ITA) for independent testing, education, and results management.",
    sections: [
      {
        heading: "CLEAN SPORT EDUCATION & TESTING",
        paragraphs: [
          "Every international competitor completes certified anti-doping education prior to World Series and World Championship participation.",
        ],
        bullets: [
          "WADA 2026 Prohibited List & Therapeutic Use Exemptions (TUE)",
          "In-Competition & Out-of-Competition Whereabouts Testing",
          "Confidential Speak Up / Whistleblower Reporting Portal",
        ],
      },
    ],
    sidebarTitle: "ATHLETE RESOURCES",
    sidebarBody: "Explore world rankings and active athlete competition schedules across all disciplines.",
    sidebarCta: { label: "WORLD RANKINGS", href: "/rankings/world" },
  },
};

export const HISTORY_TIMELINE = [
  { year: "2025", text: "World Climbing brand identity launches globally alongside record-breaking World Series viewership and Para Climbing LA28 preparations." },
  { year: "2024", text: "Paris 2024 Olympic Games feature expanded Sport Climbing competition at Le Bourget with dedicated Speed and Boulder & Lead medal events." },
  { year: "2023", text: "Bern World Championships crown Olympic qualifiers and welcome the largest Para Climbing field in history." },
  { year: "2021", text: "Sport Climbing makes its historic Olympic debut at Tokyo 2020 with Janja Garnbret and Alberto Ginés López winning inaugural gold medals." },
  { year: "2019", text: "Hachioji World Championships serve as the first Olympic qualification event; IOC confirms climbing for Paris 2024." },
  { year: "2016", text: "The 129th IOC Session in Rio de Janeiro officially adds Sport Climbing to the Olympic Games programme for Tokyo 2020." },
  { year: "2007", text: "The International Federation of Sport Climbing (IFSC) is formally founded in Frankfurt by 48 member federations." },
  { year: "1991", text: "First-ever Climbing World Championships take place in Frankfurt, Germany, establishing international competition standards." },
  { year: "1985", text: "SportRoccia in Bardonecchia, Italy pioneers modern organised international climbing competitions." },
  { year: "1980", text: "Early artificial climbing walls and indoor training facilities spark the birth of competitive sport climbing in Europe." },
];
