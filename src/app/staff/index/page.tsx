import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function StaffPage() {
  return (
    <AboutUsView
      bannerTitle="WORLD CLIMBING STAFF"
      leadHeading="Headquarters & Global Operations Team"
      leadBody="Based in Turin, Italy, with operational personnel supporting events worldwide, the World Climbing staff delivers competition management, international television production, athlete services, and partner relations."
      bullets={[
        "Sport & Events Department — calendar operations, technical delegates, and results systems.",
        "Communications & Broadcast — global live streaming, editorial coverage, and digital media.",
        "Marketing & Commercial — global partners, licensing, and event presentation.",
        "Administration & Governance — member federation services, finance, and integrity.",
      ]}
      documents={[
        { label: "Headquarters Contact Directory", meta: "PDF · 620 KB" },
      ]}
    />
  );
}
