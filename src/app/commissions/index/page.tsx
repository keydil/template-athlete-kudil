import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function CommissionsPage() {
  return (
    <AboutUsView
      bannerTitle="COMMISSIONS"
      leadHeading="Expert Committees Driving the Sport Forward"
      leadBody="World Climbing's specialised commissions bring together athletes, physicians, route setters, judges, and governance specialists to shape rules, medical standards, and sustainability."
      bullets={[
        "Athletes' Commission — representing active competitors across all disciplines.",
        "Medical & Anti-Doping Commission — protecting athlete health and clean sport.",
        "Rules & Sport Technical Commission — refining Boulder, Lead, and Speed formats.",
        "Para Climbing & Sustainability Commissions — expanding accessibility and climate action.",
      ]}
      documents={[
        { label: "Commission Terms of Reference 2026", meta: "PDF · 1.6 MB" },
      ]}
    />
  );
}
