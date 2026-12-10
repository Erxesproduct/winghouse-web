import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { SHOP } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="relative mt-10 bg-[#2C3B87] text-white">
      {/* Rainbow Wave Strip */}
      <div className="wh-rainbow-bar h-2.5 w-full" />

      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-16 overflow-hidden rounded-2xl bg-white p-1.5 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/wh-logo-cropped.png"
                  alt="WINGHOUSE Mongolia"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">
                  WINGHOUSE
                </div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#FFD11A]">
                  Mongolia · Official
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#DCE6FF]">
              Солонгосын WINGHOUSE албан ёсны хүүхдийн цүнх, үүргэвч болон Sanrio,
              Hello Kitty, Miffy, Pokemon, Disney, Frozen, Marvel баатруудын хөөрхөн
              ертөнц!
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={SHOP.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold hover:bg-[#FFD11A] hover:text-[#243066] transition-colors"
              >
                Facebook
              </a>
              <a
                href={SHOP.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold hover:bg-[#FF6EA9] hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Worlds */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#FFD11A] mb-4">
              Хүүхдийн ангилал
            </h3>
            <ul className="space-y-2.5 text-xs text-[#DCE6FF] font-semibold">
              <li>
                <Link href="/shop?world=bags" className="hover:text-[#FFD11A]">
                  🎒 Сурагч цүнх &amp; Үүргэвч
                </Link>
              </li>
              <li>
                <Link href="/shop?world=stationery-wallets" className="hover:text-[#FFD11A]">
                  ✏️ Үзэгний сав &amp; Түрийвч
                </Link>
              </li>
              <li>
                <Link href="/shop?world=summer-rain" className="hover:text-[#FFD11A]">
                  ☔ Зун ба Бороо (Шүхэр, Гутал)
                </Link>
              </li>
              <li>
                <Link href="/shop?world=winter-snow" className="hover:text-[#FFD11A]">
                  ⛄ Өвөл ба Цас (Бээлий, Малгай)
                </Link>
              </li>
              <li>
                <Link href="/shop?world=travel" className="hover:text-[#FFD11A]">
                  ✈️ Аялалын цүнх &amp; Паспортын гэр
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#FFD11A] mb-4">
              Эцэг эхчүүдэд
            </h3>
            <ul className="space-y-2.5 text-xs text-[#DCE6FF] font-semibold">
              <li>
                <Link href="/kids-guide" className="hover:text-[#FFD11A]">
                  🧸 Нас &amp; Дүрийн сонголт хөтөч
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-[#FFD11A]">
                  🚚 Хүргэлтийн журам (100,000₮+ үнэгүй)
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#FFD11A]">
                  📦 Захиалга шалгах &amp; Баримт
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FFD11A]">
                  🌈 WINGHOUSE Mongolia-ийн тухай
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#FFD11A]">
                  🌟 Миний булан
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#FFD11A] mb-4">
              Дэлгүүрийн хаяг
            </h3>
            <div className="flex items-start gap-2.5 text-xs text-[#DCE6FF]">
              <MapPin className="h-4 w-4 shrink-0 text-[#FFD11A] mt-0.5" />
              <span>{SHOP.address}</span>
            </div>
            <a
              href={`tel:${SHOP.phone}`}
              className="flex items-center gap-2.5 text-xs font-extrabold text-white hover:text-[#FFD11A]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#FFD11A]" />
              <span>{SHOP.phone}</span>
            </a>
            <a
              href={`mailto:${SHOP.email}`}
              className="flex items-center gap-2.5 text-xs text-[#DCE6FF] hover:text-[#FFD11A]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#FFD11A]" />
              <span>{SHOP.email}</span>
            </a>
            <div className="pt-2 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold">
                <ShieldCheck className="h-3 w-3 text-[#8DC63F]" />
                QPay v2
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold">
                <Sparkles className="h-3 w-3 text-[#FFD11A]" />
                eBarimt PosAPI 3.0
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/15 pt-6 text-[11px] text-[#C5D4FF]">
          <p>© {new Date().getFullYear()} WINGHOUSE Mongolia · winghousemongolia.com · Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Shangri-La Mall, 2 давхарт, Могжоохон булан</p>
        </div>
      </div>
    </footer>
  );
}
