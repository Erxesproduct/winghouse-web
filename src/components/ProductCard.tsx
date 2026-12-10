"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { CatalogProduct } from "@/lib/types";
import {
  WORLD_META,
  formatMnt,
  getCharacterInfo,
  getEffectivePrice,
} from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const liked = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const charInfo = getCharacterInfo(product.character);
  const world = WORLD_META[product.worldGroup];
  const primaryImage = product.images[0] || "/images/wh-logo-cropped.png";

  return (
    <article className="kids-card group relative flex flex-col overflow-hidden rounded-[1.75rem]">
      {/* Image Box */}
      <div className="relative aspect-square overflow-hidden bg-[#F7F9FF]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Top-Left Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {product.discountPercent && (
            <span className="inline-flex items-center rounded-full bg-[#EB4235] px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-sm">
              -{product.discountPercent}%
            </span>
          )}
          {!product.inStock && (
            <span className="inline-flex items-center rounded-full bg-[#243066]/80 px-2.5 py-0.5 text-[10px] font-bold text-white">
              Дууссан
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? "Хадгалснаас хасах" : "Хадгалах"}
          className={`absolute top-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
            liked
              ? "border-[#FF6EA9] bg-[#FF6EA9] text-white shadow-sm scale-105"
              : "border-white/90 bg-white/90 text-[#EB4235] hover:border-[#FF6EA9]"
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
        </button>

        {/* Character Sticker Bottom-Left */}
        {charInfo ? (
          <span
            className={`absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold shadow-sm backdrop-blur-sm ${charInfo.pillBg}`}
          >
            <span>{charInfo.emoji}</span>
            <span>{charInfo.label}</span>
          </span>
        ) : (
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#E6ECF8] bg-white/92 px-2.5 py-0.5 text-[10px] font-extrabold text-[#36489E]">
            <span>{world.emoji}</span>
            <span>{world.label}</span>
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-xs sm:text-sm font-extrabold leading-snug text-[#243066] line-clamp-2 group-hover:text-[#EB4235] transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-[11px] font-semibold text-[#6F7AA8] truncate">
            {product.categoryName}
          </p>
        </div>

        <div className="mt-3 flex items-end justify-between gap-2 border-t-2 border-dashed border-[#EEF2FA] pt-2.5">
          <div>
            <div className="text-sm sm:text-base font-extrabold text-[#EB4235]">
              {formatMnt(effectivePrice)}
            </div>
            {product.salePrice !== null && (
              <div className="text-[10px] font-bold text-[#8A94BC] line-through">
                {formatMnt(product.price)}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
            className={`inline-flex items-center gap-1 rounded-2xl px-3 py-1.5 text-[11px] font-extrabold ${
              product.inStock
                ? "toy-btn-yellow cursor-pointer"
                : "bg-[#EEF2FA] text-[#8A94BC] cursor-not-allowed"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{product.inStock ? "Сагслах" : "Дууссан"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
