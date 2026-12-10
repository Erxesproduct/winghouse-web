import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Sparkles, Truck } from "lucide-react";
import {
  CHARACTER_META,
  PRODUCTS,
  SHOP,
  WORLD_META,
  getFeaturedProducts,
  getProductsByCharacter,
  getProductsByWorld,
} from "@/lib/catalog";
import type { WorldGroupKey } from "@/lib/types";
import { HeroKidsPlayground } from "@/components/HeroKidsPlayground";
import { ProductCard } from "@/components/ProductCard";

const WORLD_ORDER: WorldGroupKey[] = [
  "bags",
  "stationery-wallets",
  "summer-rain",
  "winter-snow",
  "travel",
  "accessories",
];

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const sanrioPicks = getProductsByCharacter("sanrio")
    .filter((p) => p.inStock && p.images.length > 0)
    .slice(0, 4);
  const bagsPicks = getProductsByWorld("bags")
    .filter((p) => p.inStock && p.images.length > 0)
    .slice(0, 4);

  return (
    <div>
      {/* 1. Joyful Kids Hero */}
      <HeroKidsPlayground productCount={PRODUCTS.length} />

      {/* 2. Character Sticker World ("Хайртай баатраа сонгоорой!") */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-block rounded-full bg-[#FFF0F7] px-3 py-1 text-[11px] font-extrabold text-[#B8286B]">
              ✨ Албан ёсны лицензтэй баатрууд
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#243066]">
              Хайртай баатраа сонгоорой!
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B8BE9] hover:text-[#EB4235]"
          >
            <span>Бүх {PRODUCTS.length} бараа</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {CHARACTER_META.map((ch) => {
            const count = getProductsByCharacter(ch.id).length;
            return (
              <Link
                key={ch.id}
                href={`/shop?character=${ch.id}`}
                className={`group flex flex-col items-center justify-center rounded-3xl border-2 p-3.5 text-center transition-all hover:-translate-y-1.5 hover:shadow-md ${ch.pillBg}`}
              >
                <span className="text-3xl transition-transform group-hover:scale-120">
                  {ch.emoji}
                </span>
                <span className="mt-1.5 text-xs font-extrabold leading-tight">
                  {ch.label}
                </span>
                <span className="mt-0.5 text-[10px] font-bold opacity-75">
                  {count} бараа
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Six Colorful Kids Category Worlds */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-[#EEF7FF] px-3 py-1 text-[11px] font-extrabold text-[#2B8BE9]">
            🌈 Ангиллаар үзэх
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#243066]">
            Сургууль, цэцэрлэг, аялалд бүрэн бэлэн
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {WORLD_ORDER.map((key) => {
            const meta = WORLD_META[key];
            const items = getProductsByWorld(key);
            const cover = items.find((i) => i.images.length > 0)?.images[0] || "/images/wh-logo-cropped.png";
            return (
              <Link
                key={key}
                href={`/shop?world=${key}`}
                className={`group flex flex-col overflow-hidden rounded-3xl border-2 ${meta.bg} ${meta.border} p-3 transition-all hover:-translate-y-1.5 hover:shadow-lg`}
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cover}
                    alt={meta.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute top-2 left-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-lg shadow-sm">
                    {meta.emoji}
                  </span>
                </div>
                <div className="mt-3 text-center">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#243066]">
                    {meta.label}
                  </h3>
                  <span
                    className="mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white"
                    style={{ backgroundColor: meta.accent }}
                  >
                    {items.length} сонголт
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Rainbow Picks */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <span className="inline-block rounded-full bg-[#FFF5D6] px-3 py-1 text-[11px] font-extrabold text-[#9A5B00]">
              ⭐ Хамгийн их хайрлагдсан
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#243066]">
              Онцлох хөөрхөн бараанууд
            </h2>
          </div>
          <Link
            href="/shop?sale=1"
            className="toy-btn-blue inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-extrabold"
          >
            <span>Бүх хямдралтай бараа</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Playful Interactive Kids Guide Banner */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="relative overflow-hidden rounded-[2.25rem] border-3 border-[#FFD11A] bg-gradient-to-r from-[#36489E] via-[#2B7DE9] to-[#4A90E2] p-7 sm:p-12 text-white shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD11A] px-3.5 py-1 text-xs font-extrabold text-[#243066]">
                <Sparkles className="h-3.5 w-3.5" />
                Хүүхдэдээ төгс тохирохыг олох уу?
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                Нас, хүйс, хайртай баатраар нь{" "}
                <span className="text-[#FFD11A]">10 секундэд</span> сонгоорой!
              </h2>
              <p className="text-sm text-[#E4EEFF] max-w-xl">
                Цэцэрлэгийн хөтлөгчтэй үүргэвч үү, бага ангийн нуруу хамгаалагчтай
                сурагч цүнх үү, эсвэл өсвөр насны аялалын цүнх үү? Насны хөтөч
                танд шууд санал болгоно!
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/kids-guide"
                  className="toy-btn-yellow inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold"
                >
                  <span>Насны хөтөч нээх 🧸</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop?gender=girl"
                  className="rounded-2xl border-2 border-white/40 bg-white/15 px-5 py-3.5 text-xs font-extrabold hover:bg-[#FF6EA9] hover:border-[#FF6EA9] transition-colors"
                >
                  🎀 Охидын булан
                </Link>
                <Link
                  href="/shop?gender=boy"
                  className="rounded-2xl border-2 border-white/40 bg-white/15 px-5 py-3.5 text-xs font-extrabold hover:bg-[#8DC63F] hover:border-[#8DC63F] transition-colors"
                >
                  🦸 Хөвгүүдийн булан
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="rounded-3xl bg-white/15 backdrop-blur-md p-4 border border-white/25 text-center">
                <div className="text-3xl">🐣</div>
                <div className="mt-1.5 font-display text-base font-bold">1–5 нас</div>
                <div className="text-[11px] text-[#DCE6FF]">Хөтлөгчтэй &amp; Цэцэрлэгийн</div>
              </div>
              <div className="rounded-3xl bg-white/15 backdrop-blur-md p-4 border border-white/25 text-center">
                <div className="text-3xl">🎒</div>
                <div className="mt-1.5 font-display text-base font-bold">6–10 нас</div>
                <div className="text-[11px] text-[#DCE6FF]">Хөнгөн сурагч цүнх</div>
              </div>
              <div className="rounded-3xl bg-white/15 backdrop-blur-md p-4 border border-white/25 text-center">
                <div className="text-3xl">☔</div>
                <div className="mt-1.5 font-display text-base font-bold">4 улирал</div>
                <div className="text-[11px] text-[#DCE6FF]">Шүхэр, цув, цасны бээлий</div>
              </div>
              <div className="rounded-3xl bg-white/15 backdrop-blur-md p-4 border border-white/25 text-center">
                <div className="text-3xl">🎁</div>
                <div className="mt-1.5 font-display text-base font-bold">100% Албан ёс</div>
                <div className="text-[11px] text-[#DCE6FF]">Солонгос чанар &amp; баталгаа</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sanrio Corner */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-block rounded-full bg-[#FFF0F7] px-3 py-1 text-[11px] font-extrabold text-[#B8286B]">
              🎀 311+ Sanrio бүтээгдэхүүн
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#243066]">
              Sanrio &amp; Найзуудын булан
            </h2>
          </div>
          <Link
            href="/shop?character=sanrio"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B8286B] hover:text-[#36489E]"
          >
            <span>Бүх Sanrio үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {sanrioPicks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 7. Bags & Backpacks Corner */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-block rounded-full bg-[#FFF0EE] px-3 py-1 text-[11px] font-extrabold text-[#EB4235]">
              🎒 338+ Цүнх ба Үүргэвч
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#243066]">
              Сурагч цүнх ба Хөөрхөн үүргэвч
            </h2>
          </div>
          <Link
            href="/shop?world=bags"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#EB4235] hover:text-[#36489E]"
          >
            <span>Бүх цүнх үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {bagsPicks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 8. Trust & Shangri-La Mall Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="kids-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0EE] text-[#EB4235]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#243066]">
                100,000₮+ Үнэгүй хүргэлт
              </h3>
              <p className="mt-1 text-xs text-[#5D6894]">
                УБ хот болон орон нутгийн унаанд хүргэж өгөхөд үнэгүй (48–72 цаг).
              </p>
            </div>
          </div>

          <div className="kids-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E9F9E0] text-[#3F7B16]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#243066]">
                QPay &amp; eBarimt
              </h3>
              <p className="mt-1 text-xs text-[#5D6894]">
                Бүх банкны аппаар хялбар төлж, хувь хүн/ААН баримт шууд авна.
              </p>
            </div>
          </div>

          <div className="kids-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF8DF] text-[#D98200]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#243066]">
                100% Албан ёсны бренд
              </h3>
              <p className="mt-1 text-xs text-[#5D6894]">
                Хүүхдийн биед аюулгүй, хөнгөн, чанартай Солонгос лицензтэй бүтээлүүд.
              </p>
            </div>
          </div>

          <div className="kids-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF1FF] text-[#36489E]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#243066]">
                Shangri-La Mall 2F
              </h3>
              <p className="mt-1 text-xs text-[#5D6894]">
                {SHOP.address} · Утас: {SHOP.phone}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
