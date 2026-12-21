import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function GeneralAssemblyPage() {
  return (
    <AboutUsView
      bannerTitle="GENERAL ASSEMBLY"
      leadHeading="Annual Gathering of Member Federations"
      leadBody="Each spring, delegates from Member Federations around the globe convene at the World Climbing General Assembly to ratify competition calendars, approve budgets, vote on statutory amendments, and celebrate global milestones."
      bullets={[
        "Annual policy resolutions and strategic roadmap approvals.",
        "Host city selections for upcoming World Championships and Youth Worlds.",
        "Admission of new National Federations into the global climbing family.",
      ]}
      documents={[
        { label: "2026 General Assembly Agenda & Resolutions", meta: "PDF · 2.1 MB" },
        { label: "Delegate Handbook & Voting Procedures", meta: "PDF · 1.5 MB" },
      ]}
    />
  );
}
