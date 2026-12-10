"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, ShoppingBag, Sparkles, Store } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, openDrawer } = useStore();

  return (
    <nav
      aria-label="Гар утасны цэс"
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t-2 border-[#E6ECF8] bg-white/96 backdrop-blur-lg"
    >
      <div className="grid grid-cols-5 py-2">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold ${
            pathname === "/" ? "text-[#EB4235]" : "text-[#5D6894]"
          }`}
        >
          <Home className="h-4.5 w-4.5" />
          <span>Нүүр</span>
        </Link>

        <Link
          href="/shop"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold ${
            pathname.startsWith("/shop") ? "text-[#2B8BE9]" : "text-[#5D6894]"
          }`}
        >
          <Store className="h-4.5 w-4.5" />
          <span>Дэлгүүр</span>
        </Link>

        <Link
          href="/kids-guide"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold ${
            pathname.startsWith("/kids-guide") ? "text-[#F7941D]" : "text-[#5D6894]"
          }`}
        >
          <Sparkles className="h-4.5 w-4.5" />
          <span>Хөтөч</span>
        </Link>

        <Link
          href="/wishlist"
          className={`relative flex flex-col items-center gap-0.5 text-[10px] font-extrabold ${
            pathname.startsWith("/wishlist") ? "text-[#FF6EA9]" : "text-[#5D6894]"
          }`}
        >
          <Heart className="h-4.5 w-4.5" />
          <span>Хадгалсан</span>
          {wishlist.length > 0 && (
            <span className="absolute top-0 right-4 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF6EA9] px-1 text-[9px] font-extrabold text-white">
              {wishlist.length}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={openDrawer}
          className="relative flex flex-col items-center gap-0.5 text-[10px] font-extrabold text-[#36489E]"
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          <span>Сагс</span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-4 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EB4235] px-1 text-[9px] font-extrabold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
