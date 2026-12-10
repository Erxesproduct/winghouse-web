"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Sparkles, X } from "lucide-react";
import {
  AGE_GROUPS,
  CHARACTER_META,
  WORLD_META,
  filterProducts,
} from "@/lib/catalog";
import type { AgeGroupKey, CharacterKey, GenderKey, WorldGroupKey } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

const PAGE_SIZE = 24;

const WORLD_TABS: Array<{ id: WorldGroupKey | "all"; label: string; emoji: string }> = [
  { id: "all", label: "Бүгд", emoji: "🌈" },
  { id: "bags", label: WORLD_META.bags.label, emoji: "🎒" },
  { id: "stationery-wallets", label: WORLD_META["stationery-wallets"].label, emoji: "✏️" },
  { id: "summer-rain", label: WORLD_META["summer-rain"].label, emoji: "☔" },
  { id: "winter-snow", label: WORLD_META["winter-snow"].label, emoji: "⛄" },
  { id: "travel", label: WORLD_META.travel.label, emoji: "✈️" },
  { id: "accessories", label: WORLD_META.accessories.label, emoji: "🎀" },
];

export function ShopClient() {
  const sp = useSearchParams();
  const [world, setWorld] = useState<WorldGroupKey | "all">(
    (sp.get("world") as WorldGroupKey | "all") || "all"
  );
  const [character, setCharacter] = useState<CharacterKey | "all">(
    (sp.get("character") as CharacterKey | "all") || "all"
  );
  const [age, setAge] = useState<AgeGroupKey | "all">(
    (sp.get("age") as AgeGroupKey | "all") || "all"
  );
  const [gender, setGender] = useState<GenderKey | "all">(
    (sp.get("gender") as GenderKey | "all") || "all"
  );
  const [query, setQuery] = useState(sp.get("q") || "");
  const [onSaleOnly, setOnSaleOnly] = useState(sp.get("sale") === "1");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "newest">("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const results = useMemo(
    () =>
      filterProducts({
        query,
        world,
        character,
        age,
        gender,
        onSaleOnly,
        inStockOnly,
        sort,
      }),
    [query, world, character, age, gender, onSaleOnly, inStockOnly, sort]
  );

  const shown = results.slice(0, visibleCount);
  const hasMore = visibleCount < results.length;

  function resetFilters() {
    setWorld("all");
    setCharacter("all");
    setAge("all");
    setGender("all");
    setQuery("");
    setOnSaleOnly(false);
    setInStockOnly(false);
    setSort("featured");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      {/* Rainbow Play Header */}
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#FFD11A] bg-gradient-to-r from-[#36489E] via-[#2B7DE9] to-[#4A90E2] p-6 sm:p-9 text-white mb-7 shadow-lg">
        <span className="inline-block rounded-full bg-[#FFD11A] px-3.5 py-1 text-[11px] font-extrabold text-[#243066]">
          🌈 WINGHOUSE Mongolia · 910 албан ёсны бараа
        </span>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold">
          Хүүхдийн хөөрхөн дэлгүүр
        </h1>

        {/* World Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {WORLD_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setWorld(t.id);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                world === t.id
                  ? "bg-[#FFD11A] text-[#243066] shadow"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <span className="mr-1">{t.emoji}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Panel */}
      <div className="kids-card rounded-3xl p-4 sm:p-5 mb-7 space-y-4">
        <div className="grid md:grid-cols-12 gap-3">
          <div className="md:col-span-4 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#2B8BE9]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Hello Kitty, Miffy, цүнх, бээлий, код..."
              className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] pl-10 pr-4 py-2.5 text-xs sm:text-sm font-bold text-[#243066] focus:border-[#2B8BE9] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Баатар сонгох"
              value={character}
              onChange={(e) => {
                setCharacter(e.target.value as CharacterKey | "all");
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3 py-2.5 text-xs font-extrabold text-[#243066]"
            >
              <option value="all">✨ Бүх баатар</option>
              {CHARACTER_META.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Насны ангилал"
              value={age}
              onChange={(e) => {
                setAge(e.target.value as AgeGroupKey | "all");
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3 py-2.5 text-xs font-extrabold text-[#243066]"
            >
              <option value="all">🎂 Бүх нас</option>
              {AGE_GROUPS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.emoji} {a.range}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Хүйсээр шүүх"
              value={gender}
              onChange={(e) => {
                setGender(e.target.value as GenderKey | "all");
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3 py-2.5 text-xs font-extrabold text-[#243066]"
            >
              <option value="all">👧👦 Бүх хүүхэд</option>
              <option value="girl">🎀 Эмэгтэй хүүхдийн</option>
              <option value="boy">🦸 Эрэгтэй хүүхдийн</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Эрэмбэлэх"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as "featured" | "price-asc" | "price-desc" | "newest")
              }
              className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3 py-2.5 text-xs font-extrabold text-[#243066]"
            >
              <option value="featured">⭐ Онцлох</option>
              <option value="price-asc">Үнэ: Бага → Их</option>
              <option value="price-desc">Үнэ: Их → Бага</option>
              <option value="newest">Шинэ ирсэн</option>
            </select>
          </div>
        </div>

        {/* Quick Toggle Chips + Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#EEF2FA] pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnSaleOnly((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full border-2 px-3 py-1 text-xs font-extrabold cursor-pointer ${
                onSaleOnly
                  ? "border-[#EB4235] bg-[#EB4235] text-white"
                  : "border-[#EB4235]/30 bg-[#FFF0EE] text-[#EB4235]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              -15% Хямдралтай
            </button>
            <button
              type="button"
              onClick={() => setInStockOnly((v) => !v)}
              className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold cursor-pointer ${
                inStockOnly
                  ? "border-[#6FBF35] bg-[#6FBF35] text-white"
                  : "border-[#6FBF35]/35 bg-[#F0FAEA] text-[#3F7B16]"
              }`}
            >
              ✅ Зөвхөн бэлэн байгаа
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold text-[#5D6894]">
            <span>
              Нийт <strong className="text-[#36489E]">{results.length}</strong> бүтээгдэхүүн
            </span>
            {(world !== "all" ||
              character !== "all" ||
              age !== "all" ||
              gender !== "all" ||
              query ||
              onSaleOnly ||
              inStockOnly) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-[#FFF0EE] px-2.5 py-1 text-[11px] font-extrabold text-[#EB4235] hover:bg-[#EB4235] hover:text-white cursor-pointer"
              >
                <X className="h-3 w-3" />
                Цэвэрлэх
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {shown.length === 0 ? (
        <div className="kids-card rounded-3xl p-12 text-center">
          <div className="text-5xl">🔍</div>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#36489E]">
            Тохирох бараа олдсонгүй
          </h2>
          <p className="mt-1.5 text-xs font-semibold text-[#5D6894]">
            Шүүлтүүрээ өөрчлөөд дахин хайж үзээрэй!
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="toy-btn-yellow mt-5 rounded-2xl px-6 py-2.5 text-xs font-extrabold cursor-pointer"
          >
            Бүх барааг харах 🌈
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {shown.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="toy-btn-yellow rounded-2xl px-8 py-3.5 text-sm font-extrabold cursor-pointer"
              >
                Дахин {Math.min(PAGE_SIZE, results.length - visibleCount)} бараа үзэх (Нийт{" "}
                {results.length - visibleCount} үлдсэн) ✨
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
