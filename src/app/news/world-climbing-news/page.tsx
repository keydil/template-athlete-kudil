import React from "react";
import { NewsArchiveView } from "@/components/NewsArchiveView";
import { NEWS_ARCHIVE } from "@/data/subpagesData";

export default function WorldClimbingNewsPage() {
  const worldNews = NEWS_ARCHIVE.filter((n) => n.category !== "CONVERSATIONS");
  return <NewsArchiveView bannerTitle="WORLD CLIMBING NEWS" items={worldNews} />;
}
