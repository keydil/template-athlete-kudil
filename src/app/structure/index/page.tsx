import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function StructurePage() {
  return (
    <AboutUsView
      bannerTitle="ORGANISATIONAL STRUCTURE"
      leadHeading="Transparent International Governance"
      leadBody="World Climbing operates through a democratic governance model led by its General Assembly of Member Federations, an elected Executive Board, five Continental Councils, and specialised standing commissions."
      bullets={[
        "General Assembly: Supreme legislative body convening annually with voting Member Federations.",
        "Executive Board: Strategic oversight and policy execution between General Assemblies.",
        "Continental Councils: Africa, Asia, Europe, Oceania, and Pan America regional governance.",
        "Professional Headquarters Staff: Event operations, sport department, broadcast media, and legal integrity.",
      ]}
      documents={[
        { label: "Organisational Chart 2026", meta: "PDF · 1.1 MB" },
        { label: "Continental Council Bylaws", meta: "PDF · 1.8 MB" },
      ]}
    />
  );
}
