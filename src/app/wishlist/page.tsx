"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-[2rem] border-2 border-[#FF6EA9]/40 bg-[#FFF0F7] p-7 sm:p-9 mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6EA9] px-3.5 py-1 text-xs font-extrabold text-white">
          <Heart className="h-3.5 w-3.5 fill-current" />
          Хадгалсан жагсаалт
        </span>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#243066]">
          Миний хөөрхөн сонголтууд ({saved.length})
        </h1>
      </div>

      {saved.length === 0 ? (
        <div className="kids-card rounded-3xl p-12 text-center">
          <div className="text-5xl">💛</div>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#36489E]">
            Хадгалсан бараа одоогоор алга
          </h2>
          <p className="mt-1.5 text-xs font-semibold text-[#5D6894]">
            Таалагдсан цүнх, баатар дээрх зүрхэн дээр дарж хадгалаарай!
          </p>
          <Link
            href="/shop"
            className="toy-btn-yellow mt-6 inline-block rounded-2xl px-6 py-3 text-xs font-extrabold"
          >
            Дэлгүүр үзэх 🌈
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
