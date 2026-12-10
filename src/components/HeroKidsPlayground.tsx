"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AGE_GROUPS } from "@/lib/catalog";

export function HeroKidsPlayground({ productCount }: { productCount: number }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#E9F6FF] via-[#FFF9EA] to-[#FFF0F6] border-b-2 border-[#E6ECF8]">
      {/* Full-bleed cute editorial backdrop */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-winghouse-kids.jpg"
          alt="WINGHOUSE Mongolia хүүхдийн хөөрхөн цүнх, үүргэвч ба баатрууд"
          className="h-full w-full object-cover object-right lg:object-center"
        />
        {/* Soft dreamy cloud readability wash on left for crisp Mongolian copy */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF7]/96 via-[#FFFDF7]/84 md:via-[#FFFDF7]/68 to-transparent" />
      </div>

      {/* Cute floating decorative stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="animate-star absolute top-8 left-[6%] text-2xl">⭐</span>
        <span
          className="animate-cloud absolute top-14 left-[42%] text-3xl opacity-80 hidden md:block"
        >
          ☁️
        </span>
        <span
          className="animate-star absolute bottom-10 left-[36%] text-xl hidden sm:block"
          style={{ animationDelay: "1.6s" }}
        >
          ✨
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:py-22">
        <div className="max-w-xl">
          {/* Rainbow Sticker Tag */}
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFD11A] bg-white/95 px-4 py-1.5 text-xs font-extrabold text-[#36489E] shadow-sm">
            <span>🌈</span>
            <span>WINGHOUSE Korea · Албан ёсны дистрибьютор</span>
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.12] tracking-tight text-[#243066]">
            Хүүхэд бүрийн{" "}
            <span className="relative inline-block text-[#EB4235]">
              хайртай ертөнц
              <span className="wh-rainbow-bar absolute -bottom-1 left-0 right-0 h-2 rounded-full opacity-85" />
            </span>{" "}
            нэг дор!
          </h1>

          <p className="mt-5 text-sm sm:text-base font-semibold leading-relaxed text-[#485485]">
            Sanrio, Hello Kitty, Miffy, Pokemon, Disney, Frozen, Marvel баатруудтай
            сурагч цүнх, цэцэрлэгийн үүргэвч, үзэгний сав, шүхэр болон өвлийн
            бээлий — <strong>{productCount}+</strong> албан ёсны хөөрхөн бараа{" "}
            <span className="inline-block rounded-full bg-[#EB4235] px-2 py-0.5 text-xs font-extrabold text-white">
              -15%
            </span>{" "}
            хямдралтай!
          </p>

          {/* Puffy 3D Toy CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/shop"
              className="toy-btn-coral inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold"
            >
              <span>Дэлгүүр үзэх</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/kids-guide"
              className="toy-btn-yellow inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold"
            >
              <Sparkles className="h-4 w-4" />
              <span>Насаар нь сонгох 🧸</span>
            </Link>
          </div>

          {/* Cute Age Shortcut Stickers */}
          <div className="mt-8 grid grid-cols-3 gap-2.5 max-w-lg">
            {AGE_GROUPS.map((age) => (
              <Link
                key={age.id}
                href={`/shop?age=${age.id}`}
                className="group rounded-2xl border-2 border-[#E6ECF8] bg-white/95 p-3 text-center shadow-sm hover:-translate-y-1 hover:border-[#FFD11A] transition-all"
              >
                <div className="text-2xl">{age.emoji}</div>
                <div className="mt-1 text-xs font-extrabold text-[#243066] group-hover:text-[#EB4235]">
                  {age.range}
                </div>
                <div className="text-[10px] font-bold text-[#6F7AA8] truncate">
                  {age.label.split(" · ")[0]}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
