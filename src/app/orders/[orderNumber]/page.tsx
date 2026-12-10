"use client";

import React, { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Landmark,
  Printer,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import type { OrderRecord } from "@/lib/types";
import { formatMnt } from "@/lib/catalog";
import { BANK_TRANSFER_INFO, ORDER_STATUSES } from "@/lib/order-config";

const STEP_LIST = [
  ORDER_STATUSES.pending_payment,
  ORDER_STATUSES.paid,
  ORDER_STATUSES.confirmed,
  ORDER_STATUSES.preparing,
  ORDER_STATUSES.shipped,
  ORDER_STATUSES.delivered,
];

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = use(params);
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadOrder = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/orders?orderNumber=${encodeURIComponent(orderNumber)}`,
        { cache: "no-store" }
      );
      if (!res.ok) {
        setError("Энэ дугаартай захиалга олдсонгүй.");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setOrder(data.order);
      setError(null);
    } catch {
      setError("Захиалга ачаалахад алдаа гарлаа.");
    } finally {
      setLoading(false);
    }
  }, [orderNumber]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadOrder();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadOrder]);

  async function handleConfirmPayment() {
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, action: "confirm_payment" }),
      });
      const data = await res.json();
      if (res.ok && data.order) setOrder(data.order);
    } finally {
      setBusy(false);
    }
  }

  async function handleCheckQPay() {
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, action: "check_qpay" }),
      });
      const data = await res.json();
      if (res.ok && data.order) setOrder(data.order);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm font-bold text-[#5D6894]">
        Захиалгын мэдээллийг ачааллаж байна...
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="kids-card rounded-3xl p-10">
          <h1 className="font-display text-3xl font-bold text-[#36489E]">
            {error || "Захиалга олдсонгүй"}
          </h1>
          <Link
            href="/orders"
            className="toy-btn-yellow mt-6 inline-block rounded-2xl px-6 py-3 text-xs font-extrabold"
          >
            Буцах
          </Link>
        </div>
      </div>
    );
  }

  const statusMeta = ORDER_STATUSES[order.status];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-7">
      {/* Header */}
      <div className="rounded-[2.25rem] border-2 border-[#FFD11A] bg-gradient-to-r from-[#36489E] via-[#2B7DE9] to-[#4A90E2] p-6 sm:p-9 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <span className="inline-block rounded-full bg-[#FFD11A] px-3 py-0.5 text-[11px] font-extrabold text-[#243066]">
            WINGHOUSE Mongolia · Захиалгын баримт
          </span>
          <h1 className="mt-2 font-mono text-2xl sm:text-4xl font-bold">
            {order.orderNumber}
          </h1>
          <p className="mt-1 text-xs font-bold text-[#E4EEFF]">
            Төлөв: <strong className="text-[#FFD11A]">{statusMeta.label}</strong> ·{" "}
            {order.deliveryZoneName}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-white/40 bg-white/15 px-4 py-2 text-xs font-extrabold hover:bg-white/25 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Хэвлэх
          </button>
          <Link
            href="/shop"
            className="toy-btn-yellow rounded-2xl px-5 py-2 text-xs font-extrabold"
          >
            Дэлгүүр рүү 🌈
          </Link>
        </div>
      </div>

      {/* 6-Step Progress */}
      <div className="kids-card rounded-3xl p-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {STEP_LIST.map((st) => {
            const done = statusMeta.step >= st.step;
            return (
              <div
                key={st.id}
                className={`rounded-2xl border-2 p-3 text-center ${
                  done
                    ? "border-[#8DC63F] bg-[#F0FAEA] text-[#2F6B10]"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#5D6894]"
                }`}
              >
                <div
                  className={`mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold ${
                    done ? "bg-[#6FBF35] text-white" : "bg-[#EEF2FA] text-[#5D6894]"
                  }`}
                >
                  {done ? "✓" : st.step}
                </div>
                <div className="text-[11px] font-extrabold leading-tight">{st.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Payment & eBarimt */}
        <div className="lg:col-span-6 space-y-6">
          {order.paymentStatus !== "paid" ? (
            <section className="rounded-[2rem] border-2 border-[#FFD11A] bg-[#36489E] p-6 text-white space-y-5 shadow-xl">
              {order.paymentMethod === "qpay" && order.qpay ? (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <QrCode className="h-5 w-5 text-[#FFD11A]" />
                      <h2 className="font-display text-2xl font-bold text-[#FFD11A]">
                        QPay QR Төлбөр
                      </h2>
                    </div>
                    <span className="rounded-full bg-white/15 px-3 py-0.5 text-[10px] font-extrabold uppercase">
                      {order.qpay.mode === "live" ? "Live QPay" : "Sandbox Demo"}
                    </span>
                  </div>

                  <div className="mx-auto w-56 rounded-3xl border-4 border-[#FFD11A] bg-white p-4 shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={order.qpay.qrImage} alt="QPay QR" className="h-48 w-48 mx-auto object-contain" />
                  </div>

                  <div className="text-center">
                    <div className="text-xs text-[#DCE6FF]">Төлөх дүн</div>
                    <div className="font-display text-3xl font-bold text-[#FFD11A]">
                      {formatMnt(order.total)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {order.qpay.urls.slice(0, 6).map((b) => (
                      <a
                        key={b.name}
                        href={b.link}
                        className="rounded-xl bg-white/15 px-3 py-2 text-center text-[11px] font-extrabold hover:bg-[#FFD11A] hover:text-[#243066] transition-colors"
                      >
                        {b.description}
                      </a>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleCheckQPay}
                      className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-white/35 bg-white/10 py-3 text-xs font-extrabold cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Төлбөр шалгах
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleConfirmPayment}
                      className="toy-btn-yellow inline-flex items-center justify-center gap-1.5 rounded-2xl py-3 text-xs font-extrabold cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Төлбөр баталгаажуулах (Demo)
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <Landmark className="h-5 w-5 text-[#FFD11A]" />
                    <h2 className="font-display text-2xl font-bold text-[#FFD11A]">
                      Дансаар шилжүүлэх
                    </h2>
                  </div>
                  <div className="space-y-2 rounded-2xl bg-white/10 p-4 text-xs font-bold">
                    <div>Банк: {BANK_TRANSFER_INFO.bankName}</div>
                    <div>Хүлээн авагч: {BANK_TRANSFER_INFO.accountHolder}</div>
                    <div>
                      Гүйлгээний утга:{" "}
                      <span className="font-mono text-[#FFD11A]">
                        {order.orderNumber} / {order.customer.phone}
                      </span>
                    </div>
                    <div>Дүн: {formatMnt(order.total)}</div>
                  </div>
                  <p className="text-xs text-[#DCE6FF]">{BANK_TRANSFER_INFO.note}</p>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleConfirmPayment}
                    className="toy-btn-yellow w-full rounded-2xl py-3.5 text-xs font-extrabold cursor-pointer"
                  >
                    Шилжүүлэг баталгаажуулах (Demo)
                  </button>
                </>
              )}
            </section>
          ) : (
            <section className="rounded-3xl border-2 border-[#8DC63F] bg-[#F0FAEA] p-6">
              <div className="flex items-center gap-3 text-[#2F6B10]">
                <CheckCircle2 className="h-7 w-7 shrink-0 text-[#6FBF35]" />
                <div>
                  <h2 className="font-display text-2xl font-bold">
                    Төлбөр амжилттай баталгаажлаа! 🎉
                  </h2>
                  <p className="text-xs font-bold">
                    WINGHOUSE баг таны захиалгыг хөөрхөн савлаж бэлтгэж эхэллээ.
                  </p>
                </div>
              </div>
            </section>
          )}

          {order.ebarimt && (
            <section className="kids-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#EEF2FA] pb-3">
                <div className="flex items-center gap-2 text-[#3F7B16]">
                  <ShieldCheck className="h-5 w-5" />
                  <h2 className="font-display text-2xl font-bold text-[#243066]">
                    eBarimt Цахим баримт
                  </h2>
                </div>
                <span className="rounded-full bg-[#E9F9E0] px-3 py-1 text-[10px] font-extrabold text-[#2F6B10]">
                  {order.ebarimt.receiptType === "B2B_RECEIPT" ? "ААН (B2B)" : "Хувь хүн (B2C)"}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl bg-[#EEF7FF] p-3">
                  <div className="font-bold text-[#5D6894]">ДДТД (DDTD)</div>
                  <div className="mt-0.5 font-mono font-extrabold text-[#243066] break-all">
                    {order.ebarimt.ddtd}
                  </div>
                </div>
                {order.ebarimt.lottery ? (
                  <div className="rounded-2xl bg-[#FFF0EE] p-3">
                    <div className="font-bold text-[#EB4235]">Сугалааны дугаар</div>
                    <div className="mt-0.5 font-mono text-base font-extrabold text-[#EB4235]">
                      {order.ebarimt.lottery}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#E9F9E0] p-3">
                    <div className="font-bold text-[#2F6B10]">Байгууллагын РД</div>
                    <div className="mt-0.5 font-mono text-base font-extrabold text-[#2F6B10]">
                      {order.ebarimt.customerTin}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-xs font-bold text-[#5D6894] border-t-2 border-dashed border-[#EEF2FA] pt-3">
                <span>Нийт: <strong className="text-[#243066]">{formatMnt(order.ebarimt.amount)}</strong></span>
                <span>НӨАТ: <strong className="text-[#243066]">{formatMnt(order.ebarimt.vat)}</strong></span>
              </div>
            </section>
          )}
        </div>

        {/* Items & Delivery */}
        <div className="lg:col-span-6 space-y-6">
          <section className="kids-card rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#243066]">
              Захиалсан бараанууд
            </h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantLabel || "std"}`}
                  className="flex items-center gap-3 rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-xl object-cover bg-white" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-[#243066]">{item.name}</div>
                    <div className="text-[11px] font-bold text-[#5D6894]">
                      {item.quantity} ш × {formatMnt(item.price)}
                    </div>
                  </div>
                  <div className="text-sm font-extrabold text-[#EB4235]">
                    {formatMnt(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t-2 border-dashed border-[#EEF2FA] pt-4 text-sm">
              <div className="flex justify-between text-[#5D6894] font-bold">
                <span>Барааны дүн</span>
                <span>{formatMnt(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5D6894] font-bold">
                <span>Хүргэлт ({order.deliveryZoneName})</span>
                <span className="text-[#3F7B16]">
                  {order.deliveryFee === 0 ? "ҮНЭГҮЙ" : formatMnt(order.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#243066] border-t-2 border-dashed border-[#EEF2FA] pt-2">
                <span>Нийт</span>
                <span className="text-[#EB4235]">{formatMnt(order.total)}</span>
              </div>
            </div>
          </section>

          <section className="kids-card rounded-3xl p-6 space-y-2 text-xs font-bold text-[#485485]">
            <div className="flex items-center gap-2 text-[#36489E] mb-2">
              <Truck className="h-4 w-4 text-[#EB4235]" />
              <h3 className="font-display text-xl font-bold">Хүргэлтийн мэдээлэл</h3>
            </div>
            <div>Хүлээн авагч: {order.customer.fullName} ({order.customer.phone})</div>
            {order.customer.district && <div>Дүүрэг: {order.customer.district}</div>}
            <div>Хаяг: {order.customer.address}</div>
            {order.customer.note && <div>Тэмдэглэл: {order.customer.note}</div>}
          </section>
        </div>
      </div>
    </div>
  );
}
