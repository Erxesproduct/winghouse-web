import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { SHOP } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай — WINGHOUSE Mongolia",
  description:
    "WINGHOUSE Mongolia — Солонгосын албан ёсны хүүхдийн цүнх, үүргэвч болон дэлхийн хайртай хүүхэлдэйн баатруудын дэлгүүр.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-10">
      <section className="rounded-[2.25rem] border-2 border-[#FFD11A] bg-gradient-to-br from-[#EEF7FF] via-[#FFFBF2] to-[#FFF0F7] p-7 sm:p-12 shadow-lg">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#36489E] px-3.5 py-1 text-xs font-extrabold text-[#FFD11A]">
              <Sparkles className="h-3.5 w-3.5" />
              WINGHOUSE Mongolia · Official
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-[#243066]">
              Хүүхдийн баяр баясгаланг тээх{" "}
              <span className="text-[#EB4235]">солонгорсон чанар</span> 🌈
            </h1>
            <p className="text-sm font-semibold leading-relaxed text-[#485485]">
              WINGHOUSE бол Өмнөд Солонгосын тэргүүлэгч хүүхдийн цүнх, үүргэвч
              болон дагалдах хэрэгслийн брэнд бөгөөд Sanrio, Hello Kitty, Miffy,
              Pokemon, Disney, Frozen, Marvel зэрэг дэлхийн албан ёсны лицензтэй
              бүтээгдэхүүнүүдийг Монголын хүүхдүүдэд хүргэж байна.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="toy-btn-coral rounded-2xl px-6 py-3 text-xs font-extrabold"
              >
                Бүх бараа үзэх
              </Link>
              <Link
                href="/kids-guide"
                className="toy-btn-yellow rounded-2xl px-6 py-3 text-xs font-extrabold"
              >
                Насны хөтөч 🧸
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border-2 border-[#E6ECF8] bg-white p-8 shadow-xl text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wh-logo-cropped.png"
                alt="WINGHOUSE Mongolia"
                className="mx-auto max-h-36 object-contain"
              />
              <div className="mt-5 border-t-2 border-dashed border-[#EEF2FA] pt-4 text-xs font-bold text-[#5D6894]">
                <strong className="block font-display text-lg text-[#36489E]">
                  Shangri-La Mall · 2 давхар
                </strong>
                <span>Могжоохон булан · Утас: {SHOP.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-5">
        <div className="kids-card rounded-3xl p-6 text-center">
          <div className="text-4xl mb-3">🎒</div>
          <h2 className="font-display text-xl font-bold text-[#243066]">
            Хөнгөн, нуруунд ээлтэй
          </h2>
          <p className="mt-2 text-xs font-semibold text-[#5D6894] leading-relaxed">
            Хүүхдийн нурууны хөгжилд тохирсон амьсгалдаг зөөлөвч, цээжний түгжээ,
            хөнгөн жинтэй загвар.
          </p>
        </div>

        <div className="kids-card rounded-3xl p-6 text-center">
          <div className="text-4xl mb-3">🛡️</div>
          <h2 className="font-display text-xl font-bold text-[#243066]">
            Аюулгүй, баталгаатай
          </h2>
          <p className="mt-2 text-xs font-semibold text-[#5D6894] leading-relaxed">
            Өмнөд Солонгосын KC хүүхдийн аюулгүй байдлын стандартад бүрэн нийцсэн
            албан ёсны бүтээгдэхүүн.
          </p>
        </div>

        <div className="kids-card rounded-3xl p-6 text-center">
          <div className="text-4xl mb-3">✨</div>
          <h2 className="font-display text-xl font-bold text-[#243066]">
            14+ Хайртай баатар
          </h2>
          <p className="mt-2 text-xs font-semibold text-[#5D6894] leading-relaxed">
            Sanrio, Hello Kitty, Miffy, Pokemon, Frozen, Disney, Marvel, Molang,
            Dimonzoo зэрэг олон сонголт.
          </p>
        </div>
      </section>

      <section className="rounded-3xl bg-[#36489E] p-7 sm:p-9 text-white">
        <div className="flex items-center gap-2 text-[#FFD11A] mb-5">
          <ShieldCheck className="h-5 w-5" />
          <h2 className="font-display text-2xl font-bold">Холбоо барих</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5 text-xs font-bold">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-5 w-5 text-[#FFD11A] shrink-0" />
            <div>
              <div className="text-[#C5D4FF]">Дэлгүүр</div>
              <div>{SHOP.address}</div>
            </div>
          </div>
          <a href={`tel:${SHOP.phone}`} className="flex items-start gap-2.5 hover:text-[#FFD11A]">
            <Phone className="h-5 w-5 text-[#FFD11A] shrink-0" />
            <div>
              <div className="text-[#C5D4FF]">Утас</div>
              <div>{SHOP.phone}</div>
            </div>
          </a>
          <a href={`mailto:${SHOP.email}`} className="flex items-start gap-2.5 hover:text-[#FFD11A]">
            <Mail className="h-5 w-5 text-[#FFD11A] shrink-0" />
            <div>
              <div className="text-[#C5D4FF]">И-мэйл</div>
              <div>{SHOP.email}</div>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
