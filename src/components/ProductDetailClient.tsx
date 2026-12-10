"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import type { CatalogProduct } from "@/lib/types";
import {
  SHOP,
  WORLD_META,
  formatMnt,
  getCharacterInfo,
  getEffectivePrice,
} from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";

export function ProductDetailClient({ product }: { product: CatalogProduct }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const opt of product.options) {
      if (opt.values[0]) init[opt.name] = opt.values[0];
    }
    return init;
  });

  const images =
    product.images.length > 0 ? product.images : ["/images/wh-logo-cropped.png"];
  const effectivePrice = getEffectivePrice(product);
  const liked = isWishlisted(product.id);
  const charInfo = getCharacterInfo(product.character);
  const world = WORLD_META[product.worldGroup];

  const variantLabel = Object.entries(selectedOptions)
    .map(([k, v]) => `${k}: ${v}`)
    .join(" / ");

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Gallery */}
      <div className="lg:col-span-6 space-y-3">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] border-2 border-[#E6ECF8] bg-white shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[activeImg] || images[0]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          {product.discountPercent && (
            <span className="absolute top-4 left-4 rounded-full bg-[#EB4235] px-3.5 py-1 text-xs font-extrabold text-white shadow">
              -{product.discountPercent}% Хямдрал
            </span>
          )}
        </div>

        {images.length > 1 && (
          <div className="grid grid-cols-5 gap-2.5">
            {images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImg(i)}
                className={`aspect-square overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${
                  i === activeImg
                    ? "border-[#EB4235] scale-[1.03] shadow"
                    : "border-[#E6ECF8] opacity-75 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="lg:col-span-6 space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          {charInfo && (
            <Link
              href={`/shop?character=${charInfo.id}`}
              className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${charInfo.pillBg}`}
            >
              {charInfo.emoji} {charInfo.label}
            </Link>
          )}
          <Link
            href={`/shop?world=${product.worldGroup}`}
            className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${world.bg} ${world.border} text-[#243066]`}
          >
            {world.emoji} {world.label}
          </Link>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#243066]">
          {product.name}
        </h1>

        <div className="flex items-baseline gap-3">
          <span className="font-display text-4xl font-bold text-[#EB4235]">
            {formatMnt(effectivePrice)}
          </span>
          {product.salePrice !== null && (
            <span className="text-lg font-bold text-[#8A94BC] line-through">
              {formatMnt(product.price)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#5D6894]">
          <span className="inline-flex items-center gap-1.5 text-[#3F7B16]">
            <CheckCircle2 className="h-4 w-4" />
            {product.inStock ? `Бэлэн байгаа (${product.stock} ш)` : "Түр дууссан"}
          </span>
          {product.sku && (
            <>
              <span>·</span>
              <span>Код: {product.sku}</span>
            </>
          )}
        </div>

        {/* Options */}
        {product.options.length > 0 && (
          <div className="space-y-3 rounded-3xl border-2 border-[#E6ECF8] bg-white p-4">
            {product.options.map((opt) => (
              <div key={opt.name}>
                <div className="text-xs font-extrabold text-[#36489E] mb-2">
                  {opt.name}
                </div>
                <div className="flex flex-wrap gap-2">
                  {opt.values.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() =>
                        setSelectedOptions((prev) => ({ ...prev, [opt.name]: val }))
                      }
                      className={`rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold cursor-pointer ${
                        selectedOptions[opt.name] === val
                          ? "border-[#36489E] bg-[#36489E] text-white"
                          : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066]"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Description */}
        {product.description && (
          <div className="rounded-3xl border-2 border-[#E6ECF8] bg-white p-4 text-xs sm:text-sm leading-relaxed text-[#485485] whitespace-pre-line">
            {product.description}
          </div>
        )}

        {/* Quantity + Add to Cart */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="flex items-center gap-2 rounded-2xl border-2 border-[#E6ECF8] bg-white px-3 py-2">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="p-1 text-[#36489E] cursor-pointer"
              aria-label="Хасах"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-8 text-center text-sm font-extrabold">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="p-1 text-[#36489E] cursor-pointer"
              aria-label="Нэмэх"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, qty, variantLabel || undefined)}
            className="toy-btn-coral flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs sm:text-sm font-extrabold cursor-pointer disabled:opacity-50"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Сагсанд нэмэх · {formatMnt(effectivePrice * qty)}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хадгалах"
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition-colors cursor-pointer ${
              liked
                ? "border-[#FF6EA9] bg-[#FF6EA9] text-white"
                : "border-[#E6ECF8] bg-white text-[#EB4235] hover:border-[#FF6EA9]"
            }`}
          >
            <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Shipping & Store Box */}
        <div className="grid sm:grid-cols-2 gap-3 rounded-3xl border-2 border-[#E6ECF8] bg-[#EEF7FF] p-4 text-xs font-semibold text-[#36489E]">
          <div className="flex items-start gap-2.5">
            <Truck className="h-4 w-4 shrink-0 text-[#EB4235] mt-0.5" />
            <div>
              <strong className="block">100,000₮+ Үнэгүй хүргэлт</strong>
              <span className="text-[#5D6894]">УБ &amp; орон нутгийн унаанд · 48–72 цаг</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#3F7B16] mt-0.5" />
            <div>
              <strong className="block">Shangri-La Mall 2 давхар</strong>
              <span className="text-[#5D6894]">Могжоохон булан · Утас: {SHOP.phone}</span>
            </div>
          </div>
        </div>

        <Link
          href="/kids-guide"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B8BE9] hover:text-[#EB4235]"
        >
          <Sparkles className="h-4 w-4" />
          <span>Насны хөтөч ашиглан ижил баатартай багц олох →</span>
        </Link>
      </div>
    </div>
  );
}
