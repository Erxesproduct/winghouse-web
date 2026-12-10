"use client";

import React from "react";
import Link from "next/link";
import { Heart, Package, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export default function AccountPage() {
  const { cartCount, wishlist } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-7">
      <div className="rounded-[2rem] border-2 border-[#FFD11A] bg-gradient-to-r from-[#36489E] to-[#2B8BE9] p-7 sm:p-10 text-white shadow-lg">
        <span className="inline-block rounded-full bg-[#FFD11A] px-3.5 py-1 text-xs font-extrabold text-[#243066]">
          🌟 WINGHOUSE Mongolia
        </span>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold">
          Миний булан
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#DCE6FF]">
          Захиалга, хадгалсан хөөрхөн бараа болон насны хөтөч рүү хялбар хандаарай.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Link href="/orders" className="kids-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF1FF] text-[#36489E]">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#243066]">Миний захиалгууд</h2>
            <p className="mt-1 text-xs font-semibold text-[#5D6894]">
              QPay төлбөр, хүргэлтийн явц ба eBarimt шалгах.
            </p>
          </div>
        </Link>

        <Link href="/wishlist" className="kids-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0F7] text-[#FF6EA9]">
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#243066]">
              Хадгалсан ({wishlist.length})
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#5D6894]">
              Таалагдсан баатрууд ба цүнхний жагсаалт.
            </p>
          </div>
        </Link>

        <Link href="/kids-guide" className="kids-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF8DF] text-[#F7941D]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#243066]">Насны хөтөч</h2>
            <p className="mt-1 text-xs font-semibold text-[#5D6894]">
              Нас, хүйс, хайртай баатраар нь хурдан сонгох.
            </p>
          </div>
        </Link>

        <Link href="/cart" className="kids-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0EE] text-[#EB4235]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#243066]">
              Сагс ({cartCount})
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#5D6894]">
              Сагсанд хийсэн бараагаа шалгаж захиалах.
            </p>
          </div>
        </Link>
      </div>

      <div className="kids-card rounded-3xl p-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-bold text-[#36489E]">
          <Truck className="h-5 w-5 text-[#EB4235]" />
          <span>100,000₮-өөс дээш УБ болон орон нутгийн унаанд үнэгүй хүргэнэ!</span>
        </div>
        <Link href="/delivery" className="text-xs font-extrabold text-[#2B8BE9] hover:underline">
          Журам →
        </Link>
      </div>
    </div>
  );
}
