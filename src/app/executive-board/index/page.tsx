import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function ExecutiveBoardPage() {
  return (
    <AboutUsView
      bannerTitle="EXECUTIVE BOARD"
      leadHeading="Leadership Elected by Member Federations"
      leadBody="The Executive Board guides World Climbing's long-term vision, Olympic and Paralympic relationships, financial stewardship, and global event standards."
      bullets={[
        "President & Vice Presidents elected for four-year Olympic cycles.",
        "Secretary General and Treasurer overseeing governance and audited budgets.",
        "Athletes' Commission President serving with full voting representation on the Board.",
        "Continental Council Presidents representing all five global regions.",
      ]}
      documents={[
        { label: "Executive Board Minutes Summary 2026", meta: "PDF · 980 KB" },
        { label: "Code of Ethics & Conflict of Interest Policy", meta: "PDF · 1.4 MB" },
      ]}
    />
  );
}
