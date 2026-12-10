import React from "react";
import type { Metadata } from "next";
import { KidsGuideClient } from "@/components/KidsGuideClient";

export const metadata: Metadata = {
  title: "Насны хөтөч — Хүүхдийн цүнх ба баатар сонгох",
  description:
    "Хүүхдийн нас, хүйс, хайртай баатар болон улирлаар WINGHOUSE-ийн төгс цүнх, дагалдах хэрэгслийг 10 секундэд сонгоорой.",
};

export default function KidsGuidePage() {
  return <KidsGuideClient />;
}
