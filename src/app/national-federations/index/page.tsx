import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function NationalFederationsPage() {
  return (
    <AboutUsView
      bannerTitle="NATIONAL FEDERATIONS"
      leadHeading="Over 100 Member Nations Across Five Continents"
      leadBody="National Federations are the heartbeat of World Climbing, overseeing national championships, athlete licensing, youth pathways, and grassroots climbing gym partnerships in every corner of the world."
      bullets={[
        "Europe Council — 42 Member Federations",
        "Asia Council — 24 Member Federations",
        "Pan America Council — 19 Member Federations",
        "Africa Council — 12 Member Federations",
        "Oceania Council — 5 Member Federations",
      ]}
      documents={[
        { label: "Directory of Recognised Member Federations", meta: "PDF · 3.0 MB" },
        { label: "New Federation Membership Application Guide", meta: "PDF · 1.2 MB" },
      ]}
    />
  );
}
