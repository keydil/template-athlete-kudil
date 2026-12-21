import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function AboutIfscPage() {
  return (
    <AboutUsView
      bannerTitle="ABOUT WORLD CLIMBING"
      leadHeading="Governing Competitive Climbing Worldwide"
      leadBody="World Climbing—formerly known as the International Federation of Sport Climbing (IFSC)—is the international governing body recognised by the International Olympic Committee (IOC) and International Paralympic Committee (IPC) for the sport of competition climbing across Boulder, Lead, Speed, and Para Climbing."
      bullets={[
        "Promote, regulate, and expand Sport Climbing and Para Climbing across more than 100 Member Federations worldwide.",
        "Deliver world-class international events including the World Climbing Series, World Championships, and Olympic & Paralympic competitions.",
        "Uphold fair play, athlete health, sustainability, and inclusive youth development pathways on every continent.",
      ]}
      documents={[
        { label: "World Climbing Statutes & Constitution", meta: "PDF · 2.4 MB" },
        { label: "2026 Official Competition Rules", meta: "PDF · 4.1 MB" },
        { label: "World Climbing Strategic Plan 2024–2040", meta: "PDF · 3.8 MB" },
        { label: "Annual Financial & Governance Report 2025", meta: "PDF · 1.9 MB" },
      ]}
    />
  );
}
