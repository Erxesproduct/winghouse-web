"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { formatMnt } from "@/lib/catalog";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/order-config";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    drawerOpen,
    closeDrawer,
    updateQty,
    removeFromCart,
  } = useStore();

  if (!drawerOpen) return null;

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={closeDrawer}
        className="absolute inset-0 bg-[#243066]/55 backdrop-blur-sm"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFBF2] text-[#243066] shadow-2xl">
        <div className="wh-rainbow-bar h-2 w-full" />
        <div className="flex items-center justify-between bg-[#36489E] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FFD11A]" />
            <div>
              <h2 className="font-display text-lg font-bold leading-none">
                Миний сагс ({cartCount})
              </h2>
              <p className="mt-1 text-[11px] text-[#DCE6FF]">
                WINGHOUSE албан ёсны бүтээгдэхүүн
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Хаах"
            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Rainbow Free Delivery Meter (100,000₮) */}
        <div className="border-b-2 border-[#E6ECF8] bg-[#EEF7FF] px-5 py-3">
          <div className="flex items-center justify-between text-xs font-bold">
            {remaining === 0 ? (
              <span className="flex items-center gap-1.5 text-[#3F7B16]">
                <Sparkles className="h-4 w-4 text-[#7EC238]" />
                🎉 ҮНЭГҮЙ хүргэлтийн эрх нээгдлээ!
              </span>
            ) : (
              <span>
                Үнэгүй хүргэлт хүртэл{" "}
                <strong className="text-[#EB4235]">{formatMnt(remaining)}</strong> үлдлээ!
              </span>
            )}
            <span className="text-[#36489E]">{progress}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white border border-[#D4E2F7]">
            <div
              className="wh-rainbow-bar h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="text-5xl">🎒</div>
              <p className="mt-4 font-display text-xl font-bold text-[#36489E]">
                Сагс хоосон байна
              </p>
              <p className="mt-1.5 max-w-xs text-xs text-[#5D6894]">
                Sanrio, Hello Kitty, Miffy, Pokemon, Marvel хөөрхөн цүнх, түрийвчүүдээс сонгоорой!
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="toy-btn-yellow mt-6 rounded-2xl px-6 py-3 text-xs font-extrabold"
              >
                Дэлгүүр үзэх 🌈
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantLabel || "std"}`}
                className="flex gap-3 rounded-3xl border-2 border-[#E6ECF8] bg-white p-3"
              >
                <Link
                  href={`/products/${item.slug}`}
                  onClick={closeDrawer}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#F5F8FF]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeDrawer}
                      className="line-clamp-2 text-xs font-extrabold text-[#243066] hover:text-[#EB4235]"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantLabel)}
                      className="text-[#EB4235]/60 hover:text-[#EB4235] cursor-pointer"
                      aria-label="Устгах"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  {item.variantLabel && (
                    <span className="text-[11px] font-bold text-[#2B8BE9]">
                      {item.variantLabel}
                    </span>
                  )}
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-[#EB4235]">
                      {formatMnt(item.price * item.quantity)}
                    </span>
                    <div className="flex items-center gap-1 rounded-full border-2 border-[#E6ECF8] bg-[#FFFBF2] px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity - 1, item.variantLabel)}
                        className="p-1 text-[#36489E] cursor-pointer"
                        aria-label="Хасах"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-5 text-center text-xs font-extrabold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity + 1, item.variantLabel)}
                        className="p-1 text-[#36489E] cursor-pointer"
                        aria-label="Нэмэх"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t-2 border-[#E6ECF8] bg-white px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5D6894]">Барааны нийт дүн</span>
              <span className="font-display text-2xl font-bold text-[#36489E]">
                {formatMnt(cartSubtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFBF2] py-3 text-xs font-extrabold text-[#36489E]"
              >
                Сагс үзэх
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="toy-btn-coral flex items-center justify-center rounded-2xl py-3 text-xs font-extrabold"
              >
                Захиалах →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
