"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { formatMnt } from "@/lib/catalog";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/order-config";

export default function CartPage() {
  const { cart, cartSubtotal, updateQty, removeFromCart, clearCart } = useStore();
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <span className="inline-block rounded-full bg-[#FFF5D6] px-3 py-1 text-[11px] font-extrabold text-[#9A5B00]">
            🎒 Миний сагс
          </span>
          <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#243066]">
            Захиалгын сагс
          </h1>
        </div>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-extrabold text-[#EB4235] hover:underline cursor-pointer"
          >
            Сагс хоослох
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="kids-card rounded-3xl p-12 text-center">
          <div className="text-5xl">🎒</div>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#36489E]">
            Таны сагс хоосон байна
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="toy-btn-coral rounded-2xl px-6 py-3 text-xs font-extrabold">
              Дэлгүүр үзэх 🌈
            </Link>
            <Link href="/kids-guide" className="toy-btn-yellow rounded-2xl px-6 py-3 text-xs font-extrabold">
              Насны хөтөч 🧸
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantLabel || "std"}`}
                className="kids-card rounded-3xl p-4 flex gap-4"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#F7F9FF]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      className="text-sm sm:text-base font-extrabold text-[#243066] hover:text-[#EB4235]"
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
                    <span className="text-xs font-bold text-[#2B8BE9]">{item.variantLabel}</span>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity - 1, item.variantLabel)}
                        className="p-1 text-[#36489E] cursor-pointer"
                        aria-label="Хасах"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-6 text-center text-xs font-extrabold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity + 1, item.variantLabel)}
                        className="p-1 text-[#36489E] cursor-pointer"
                        aria-label="Нэмэх"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-base font-extrabold text-[#EB4235]">
                      {formatMnt(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 rounded-[2rem] border-2 border-[#FFD11A] bg-[#36489E] p-6 text-white space-y-5 shadow-xl">
            <h2 className="font-display text-2xl font-bold text-[#FFD11A]">
              Тооцооны хураангуй
            </h2>
            <div className="space-y-2 text-sm border-b border-white/15 pb-4">
              <div className="flex justify-between">
                <span className="text-[#DCE6FF]">Барааны дүн</span>
                <span className="font-extrabold">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#DCE6FF]">Хүргэлт (УБ)</span>
                <span className="font-extrabold text-[#8DC63F]">
                  {remaining === 0 ? "ҮНЭГҮЙ 🎉" : "5,000₮"}
                </span>
              </div>
            </div>
            {remaining > 0 && (
              <div className="rounded-2xl bg-white/12 p-3 text-xs font-bold text-[#FFD11A]">
                ✨ {formatMnt(remaining)} нэмбэл ҮНЭГҮЙ хүргүүлнэ!
              </div>
            )}
            <Link
              href="/checkout"
              className="toy-btn-yellow w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold"
            >
              <span>Төлбөр төлөх</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
