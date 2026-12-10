"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { SHOP } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "/shop", label: "Бүх бараа", emoji: "🌈" },
  { href: "/shop?world=bags", label: "Цүнх & Үүргэвч", emoji: "🎒" },
  { href: "/kids-guide", label: "Насны хөтөч", emoji: "🧸" },
  { href: "/shop?sale=1", label: "-15% Хямдрал", emoji: "⭐" },
  { href: "/delivery", label: "Хүргэлт", emoji: "🚚" },
  { href: "/orders", label: "Захиалга", emoji: "📦" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, openDrawer } = useStore();

  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const mobileMenuOpen = menuOpenPath === pathname;

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  return (
    <header className="sticky top-0 z-40">
      {/* 5-Color WINGHOUSE Rainbow Ribbon Top Bar */}
      <div className="wh-rainbow-bar h-2 w-full" />

      {/* Cute Cheerful Announcement Strip */}
      <div className="bg-[#36489E] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:text-xs font-bold">
          <div className="flex items-center gap-2 truncate">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FFD11A]" />
            <span className="truncate">
              🎉 100,000₮-өөс дээш УБ &amp; орон нутгийн унаанд ҮНЭГҮЙ хүргэлт · Shangri-La Mall 2 давхар
            </span>
          </div>
          <a
            href={`tel:${SHOP.phone}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-[#FFD11A] hover:text-white transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{SHOP.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Playful Cloud Header */}
      <div className="border-b-2 border-[#E6ECF8] bg-[#FFFDF8]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          {/* Official Rainbow WH Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="h-11 w-14 overflow-hidden rounded-2xl border-2 border-[#E6ECF8] bg-white p-1 shadow-sm transition-transform group-hover:scale-105 group-hover:rotate-[-2deg]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wh-logo-cropped.png"
                alt="WINGHOUSE Mongolia лого"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#36489E]">
                WING<span className="text-[#EB4235]">HOUSE</span>
              </div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F7941D]">
                Mongolia · Kids World
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {NAV_LINKS.map((item) => {
              const isGuide = item.href === "/kids-guide";
              const isSale = item.href.includes("sale=1");
              const active = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-xs font-extrabold transition-all ${
                    isSale
                      ? "bg-[#FFF0EE] text-[#EB4235] border-2 border-[#EB4235]/30 hover:bg-[#EB4235] hover:text-white"
                      : isGuide
                        ? "bg-[#FFF8DF] text-[#9A5B00] border-2 border-[#FFD11A] hover:bg-[#FFD11A] hover:text-[#243066]"
                        : active
                          ? "bg-[#36489E] text-white"
                          : "text-[#243066] hover:bg-[#EEF7FF] hover:text-[#2B8BE9]"
                  }`}
                >
                  <span className="mr-1">{item.emoji}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Бараа хайх"
              className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#E6ECF8] bg-white text-[#36489E] hover:border-[#2B8BE9] hover:bg-[#EEF7FF] transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Хадгалсан бараа"
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#E6ECF8] bg-white text-[#EB4235] hover:border-[#FF6EA9] hover:bg-[#FFF0F7] transition-colors"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF6EA9] px-1 text-[10px] font-extrabold text-white shadow">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Сагс нээх"
              className="toy-btn-yellow relative flex h-10 items-center gap-2 rounded-2xl px-3.5 sm:px-4 text-xs font-extrabold cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#243066]" />
              <span className="hidden sm:inline">Сагс</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EB4235] px-1.5 text-[11px] font-extrabold text-white">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpenPath(mobileMenuOpen ? null : pathname)}
              aria-label="Цэс нээх"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#E6ECF8] bg-white text-[#36489E]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Inline Cute Search Bar */}
        {searchOpen && (
          <div className="border-t-2 border-[#E6ECF8] bg-[#EEF7FF] px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Hello Kitty, Miffy, Sanrio, Pokemon, сурагч цүнх, бээлий хайх..."
                autoFocus
                className="flex-1 rounded-2xl border-2 border-[#2B8BE9]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#243066] placeholder:text-[#7F8AB5] focus:border-[#36489E] focus:outline-none"
              />
              <button
                type="submit"
                className="toy-btn-coral rounded-2xl px-5 py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Хайх
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-[#E6ECF8] bg-[#FFFDF8] px-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenPath(null)}
                  className="flex items-center gap-2 rounded-2xl border-2 border-[#E6ECF8] bg-white px-3.5 py-3 text-xs font-extrabold text-[#243066] hover:border-[#FFD11A]"
                >
                  <span>{item.emoji}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link
                href="/about"
                onClick={() => setMenuOpenPath(null)}
                className="flex items-center gap-2 rounded-2xl border-2 border-[#E6ECF8] bg-white px-3.5 py-3 text-xs font-extrabold text-[#243066]"
              >
                <Star className="h-3.5 w-3.5 text-[#F7941D]" />
                <span>Бидний тухай</span>
              </Link>
              <Link
                href="/account"
                onClick={() => setMenuOpenPath(null)}
                className="flex items-center gap-2 rounded-2xl border-2 border-[#E6ECF8] bg-white px-3.5 py-3 text-xs font-extrabold text-[#243066]"
              >
                <span>🌟</span>
                <span>Миний булан</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
