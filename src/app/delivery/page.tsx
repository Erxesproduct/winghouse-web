import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, CreditCard, MapPin, Phone, Truck } from "lucide-react";
import { DELIVERY_ZONES, ORDER_STATUSES } from "@/lib/order-config";
import { SHOP, formatMnt } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Хүргэлт ба Захиалгын журам",
  description:
    "WINGHOUSE Mongolia — 100,000₮-өөс дээш УБ болон орон нутгийн унаанд үнэгүй хүргэлт (48–72 цаг), Shangri-La Mall 2F Могжоохон булан.",
};

const WORKFLOW = [
  ORDER_STATUSES.pending_payment,
  ORDER_STATUSES.paid,
  ORDER_STATUSES.confirmed,
  ORDER_STATUSES.preparing,
  ORDER_STATUSES.shipped,
  ORDER_STATUSES.delivered,
];

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-10">
      <div className="rounded-[2.25rem] border-2 border-[#FFD11A] bg-gradient-to-r from-[#36489E] via-[#2B7DE9] to-[#4A90E2] p-7 sm:p-10 text-white shadow-xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD11A] px-3.5 py-1 text-xs font-extrabold text-[#243066]">
          <Truck className="h-3.5 w-3.5" />
          Хүргэлтийн бүс ба Үнэ
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold">
          100,000₮-өөс дээш ҮНЭГҮЙ хүргэлт! 🚚
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#E4EEFF] whitespace-pre-line">
          {SHOP.deliveryRule}
        </p>
      </div>

      {/* Zones */}
      <section>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#243066] mb-5">
          Хүргэлтийн сонголтууд
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {DELIVERY_ZONES.map((z) => (
            <div key={z.id} className="kids-card rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#243066]">
                    {z.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#FFF5D6] border border-[#FFD11A] px-3 py-1 text-xs font-extrabold text-[#9A5B00]">
                    {z.fee === 0 ? "Үнэгүй" : formatMnt(z.fee)}
                  </span>
                </div>
                <p className="mt-1 text-xs font-extrabold text-[#EB4235]">
                  {z.subtitle}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#5D6894]">
                  {z.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-[#EEF2FA] pt-3 text-[11px] font-extrabold text-[#3F7B16]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {z.eta}
                </span>
                {z.freeOver && z.freeOver > 0 ? (
                  <span>{formatMnt(z.freeOver)}+ үнэгүй</span>
                ) : (
                  <span>Шууд авах</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Order Statuses */}
      <section className="kids-card rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#243066] mb-2">
          Захиалгын 6 үе шат
        </h2>
        <p className="text-xs font-bold text-[#5D6894] mb-6">
          Таны захиалга төлбөр төлөгдсөн мөчөөс эхлэн дараах төлөвөөр явагдана:
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORKFLOW.map((st) => (
            <div
              key={st.id}
              className="rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#36489E] text-[11px] font-extrabold text-white">
                  {st.step}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${st.color}`}>
                  {st.label}
                </span>
              </div>
              <p className="text-xs text-[#5D6894] leading-relaxed">{st.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment & Store */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-[#36489E] p-6 text-white space-y-3">
          <div className="flex items-center gap-2 text-[#FFD11A]">
            <CreditCard className="h-5 w-5" />
            <h3 className="font-display text-2xl font-bold">Төлбөрийн нөхцөл</h3>
          </div>
          <p className="text-xs text-[#DCE6FF] leading-relaxed">{SHOP.paymentRule}</p>
          <ul className="space-y-2 text-xs font-bold text-[#FFFDF8] pt-1">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#8DC63F]" />
              QPay QR — бүх банкны аппаар шууд төлөх
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#8DC63F]" />
              eBarimt цахим баримт (Хувь хүн / ААН 7 оронтой РД)
            </li>
          </ul>
        </div>

        <div className="kids-card rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#EB4235] mb-2">
              <MapPin className="h-5 w-5" />
              <h3 className="font-display text-2xl font-bold text-[#243066]">
                Дэлгүүрийн хаяг
              </h3>
            </div>
            <p className="text-sm font-extrabold text-[#243066]">{SHOP.address}</p>
            <p className="mt-1 text-xs font-semibold text-[#5D6894]">
              Хүүхэдтэйгээ хамт хүрэлцэн ирж цүнхээ өмсөж үзээд сонгох боломжтой!
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`tel:${SHOP.phone}`}
              className="toy-btn-blue inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-extrabold"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{SHOP.phone}</span>
            </a>
            <Link
              href="/shop"
              className="toy-btn-yellow inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-extrabold"
            >
              Дэлгүүр үзэх 🌈
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
