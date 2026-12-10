"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";

const SAVED_ORDERS_KEY = "winghouse_orders_v1";

export default function OrdersPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recentNumbers, setRecentNumbers] = useState<string[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(SAVED_ORDERS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setRecentNumbers(parsed);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    if (!cleaned) return;
    router.push(`/orders/${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      <div className="rounded-[2.25rem] border-2 border-[#FFD11A] bg-gradient-to-r from-[#36489E] via-[#2B7DE9] to-[#4A90E2] p-7 sm:p-10 text-white shadow-xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD11A] px-3.5 py-1 text-xs font-extrabold text-[#243066]">
          <Package className="h-3.5 w-3.5" />
          Захиалга хянах
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold">
          Таны захиалга ба Баримт 📦
        </h1>
        <p className="mt-2 text-xs sm:text-sm font-semibold text-[#E4EEFF]">
          Захиалгын дугаараа (жишээ: WH-261210-1234) оруулж QPay төлбөр болон eBarimt баримтаа шалгаарай.
        </p>

        <form onSubmit={handleLookup} className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#2B8BE9]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="WH-xxxxxx-xxxx захиалгын дугаар..."
              className="w-full rounded-2xl border-2 border-white bg-white pl-11 pr-4 py-3 text-sm font-mono font-bold text-[#243066] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="toy-btn-yellow rounded-2xl px-7 py-3 text-xs font-extrabold cursor-pointer"
          >
            Шалгах
          </button>
        </form>
      </div>

      {recentNumbers.length > 0 && (
        <section className="kids-card rounded-3xl p-6">
          <h2 className="font-display text-2xl font-bold text-[#36489E] mb-4">
            Сүүлд хийсэн захиалгууд
          </h2>
          <div className="space-y-2.5">
            {recentNumbers.map((num) => (
              <Link
                key={num}
                href={`/orders/${num}`}
                className="flex items-center justify-between rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-4 py-3 hover:border-[#FFD11A]"
              >
                <span className="font-mono text-sm font-extrabold text-[#243066]">{num}</span>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#EB4235]">
                  Дэлгэрэнгүй <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
