import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Дэлгүүр — Хүүхдийн цүнх, үүргэвч & дүрийн бараа",
  description:
    "WINGHOUSE Mongolia — 910+ албан ёсны Sanrio, Hello Kitty, Miffy, Pokemon, Disney, Frozen, Marvel хүүхдийн цүнх, үзэгний сав, шүхэр, өвлийн бээлий.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-bold text-[#5D6894]">
          Хөөрхөн бараануудыг ачааллаж байна... 🌈
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
