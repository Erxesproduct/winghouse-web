"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  AGE_GROUPS,
  CHARACTER_META,
  WORLD_META,
  filterProducts,
} from "@/lib/catalog";
import type { AgeGroupKey, CharacterKey, GenderKey, WorldGroupKey } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

const SEASONS: Array<{ id: WorldGroupKey | "all"; label: string; emoji: string }> = [
  { id: "all", label: "Бүх төрөл", emoji: "🌈" },
  { id: "bags", label: "Сургууль / Цэцэрлэг цүнх", emoji: "🎒" },
  { id: "stationery-wallets", label: "Үзэгний сав & Түрийвч", emoji: "✏️" },
  { id: "summer-rain", label: "Зун & Бороо", emoji: "☔" },
  { id: "winter-snow", label: "Өвөл & Цас", emoji: "⛄" },
  { id: "travel", label: "Аялал", emoji: "✈️" },
];

export function KidsGuideClient() {
  const [age, setAge] = useState<AgeGroupKey>("kids");
  const [gender, setGender] = useState<GenderKey | "all">("all");
  const [character, setCharacter] = useState<CharacterKey | "all">("all");
  const [world, setWorld] = useState<WorldGroupKey | "all">("bags");

  const recommendations = useMemo(() => {
    const exact = filterProducts({
      age,
      gender,
      character,
      world,
      inStockOnly: true,
      sort: "featured",
    });
    if (exact.length >= 4) return exact.slice(0, 12);
    // Broaden gently if combination is very specific
    return filterProducts({
      character,
      world,
      inStockOnly: true,
      sort: "featured",
    }).slice(0, 12);
  }, [age, gender, character, world]);

  const shopLink = `/shop?age=${age}${gender !== "all" ? `&gender=${gender}` : ""}${
    character !== "all" ? `&character=${character}` : ""
  }${world !== "all" ? `&world=${world}` : ""}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-[2.25rem] border-2 border-[#FFD11A] bg-gradient-to-r from-[#FF6EA9] via-[#F7941D] to-[#FFD11A] p-7 sm:p-10 text-white shadow-xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-extrabold text-[#36489E]">
          <Sparkles className="h-3.5 w-3.5 text-[#F7941D]" />
          Эцэг эх &amp; Хүүхдүүдэд зориулсан хөтөч
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white drop-shadow-sm">
          Хүүхдэдээ төгс тохирохыг 4 алхмаар сонгоорой! 🧸
        </h1>
        <p className="mt-2 max-w-2xl text-xs sm:text-sm font-bold text-white/95">
          Нас, хүйс, хайртай баатар болон улирлаа дарахад WINGHOUSE-ийн 910 албан ёсны
          бүтээгдэхүүнээс хамгийн тохирохыг шууд харуулна.
        </p>
      </div>

      {/* 4 Interactive Playful Pickers */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Step 1: Age */}
        <section className="kids-card rounded-3xl p-5">
          <h2 className="font-display text-xl font-bold text-[#36489E] mb-3">
            1. Хүүхдийн нас хэд вэ?
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            {AGE_GROUPS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAge(a.id)}
                className={`rounded-2xl border-2 p-3 text-center transition-all cursor-pointer ${
                  age === a.id
                    ? "border-[#36489E] bg-[#36489E] text-white shadow-md scale-[1.02]"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066] hover:border-[#FFD11A]"
                }`}
              >
                <div className="text-2xl">{a.emoji}</div>
                <div className="mt-1 text-xs font-extrabold">{a.range}</div>
                <div className="text-[10px] opacity-80">{a.label.split(" · ")[0]}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 2: Gender */}
        <section className="kids-card rounded-3xl p-5">
          <h2 className="font-display text-xl font-bold text-[#36489E] mb-3">
            2. Хэнд зориулж авах вэ?
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: "all" as const, label: "Бүгд", emoji: "🌈" },
              { id: "girl" as const, label: "Охин", emoji: "🎀" },
              { id: "boy" as const, label: "Хүү", emoji: "🦸" },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGender(g.id)}
                className={`rounded-2xl border-2 p-3 text-center transition-all cursor-pointer ${
                  gender === g.id
                    ? "border-[#FF6EA9] bg-[#FF6EA9] text-white shadow-md scale-[1.02]"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066] hover:border-[#FF6EA9]"
                }`}
              >
                <div className="text-2xl">{g.emoji}</div>
                <div className="mt-1 text-xs font-extrabold">{g.label}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 3: World / Activity */}
        <section className="kids-card rounded-3xl p-5">
          <h2 className="font-display text-xl font-bold text-[#36489E] mb-3">
            3. Юунд хэрэглэх вэ?
          </h2>
          <div className="flex flex-wrap gap-2">
            {SEASONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setWorld(s.id)}
                className={`rounded-2xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                  world === s.id
                    ? "border-[#2B8BE9] bg-[#2B8BE9] text-white shadow"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066] hover:border-[#2B8BE9]"
                }`}
              >
                <span className="mr-1">{s.emoji}</span>
                {s.label}
              </button>
            ))}
          </div>
        </section>

        {/* Step 4: Favorite Character */}
        <section className="kids-card rounded-3xl p-5">
          <h2 className="font-display text-xl font-bold text-[#36489E] mb-3">
            4. Хайртай баатар нь хэн бэ?
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCharacter("all")}
              className={`rounded-full border-2 px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                character === "all"
                  ? "border-[#EB4235] bg-[#EB4235] text-white"
                  : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066]"
              }`}
            >
              ✨ Бүгд
            </button>
            {CHARACTER_META.slice(0, 10).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCharacter(c.id)}
                className={`rounded-full border-2 px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                  character === c.id
                    ? "border-[#EB4235] bg-[#EB4235] text-white shadow"
                    : c.pillBg
                }`}
              >
                <span className="mr-1">{c.emoji}</span>
                {c.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Live Recommendations */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#243066]">
              Танд санал болгох хөөрхөн сонголтууд ({recommendations.length})
            </h2>
            <p className="text-xs font-bold text-[#5D6894] mt-0.5">
              {world !== "all" ? `${WORLD_META[world].emoji} ${WORLD_META[world].label}` : "🌈 Бүх ангилал"}
            </p>
          </div>
          <Link
            href={shopLink}
            className="toy-btn-yellow inline-flex items-center gap-1.5 rounded-2xl px-5 py-2.5 text-xs font-extrabold"
          >
            <span>Дэлгүүр дээр бүгдийг үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {recommendations.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
