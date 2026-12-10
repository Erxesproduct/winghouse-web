"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  CreditCard,
  Landmark,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { formatMnt } from "@/lib/catalog";
import {
  DELIVERY_ZONES,
  UB_DISTRICTS,
  calculateDeliveryFee,
} from "@/lib/order-config";
import type {
  DeliveryZoneId,
  EBarimtReceiptType,
  PaymentMethodId,
} from "@/lib/types";

const SAVED_ORDERS_KEY = "winghouse_orders_v1";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState(UB_DISTRICTS[0]);
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneId>("ub-standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EBarimtReceiptType>("B2C_RECEIPT");
  const [companyRd, setCompanyRd] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deliveryFee = calculateDeliveryFee(deliveryZone, cartSubtotal);
  const total = cartSubtotal + deliveryFee;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }
    if (!fullName.trim() || !phone.trim()) {
      setError("Захиалагчийн нэр болон утасны дугаараа бөглөнө үү.");
      return;
    }
    if (deliveryZone !== "pickup" && !address.trim()) {
      setError("Хүргэлтийн хаягаа оруулна уу.");
      return;
    }
    if (ebarimtType === "B2B_RECEIPT" && !/^\d{7}$/.test(companyRd.trim())) {
      setError("Байгууллагын регистр (РД) яг 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            variantLabel: i.variantLabel,
          })),
          deliveryZone,
          paymentMethod,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim() || undefined,
            district,
            address: address.trim(),
            note: note.trim() || undefined,
          },
          ebarimtType,
          ebarimtCompanyRd:
            ebarimtType === "B2B_RECEIPT" ? companyRd.trim() : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Захиалга үүсгэхэд алдаа гарлаа.");
        setSubmitting(false);
        return;
      }

      try {
        const raw = window.localStorage.getItem(SAVED_ORDERS_KEY);
        const prev = raw ? (JSON.parse(raw) as string[]) : [];
        const next = [
          data.order.orderNumber,
          ...prev.filter((n) => n !== data.order.orderNumber),
        ].slice(0, 20);
        window.localStorage.setItem(SAVED_ORDERS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }

      clearCart();
      router.push(`/orders/${data.order.orderNumber}`);
    } catch {
      setError("Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="kids-card rounded-3xl p-10">
          <div className="text-5xl">🎒</div>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#36489E]">
            Сагсанд бараа алга байна
          </h1>
          <Link
            href="/shop"
            className="toy-btn-yellow mt-6 inline-block rounded-2xl px-7 py-3 text-xs font-extrabold"
          >
            Дэлгүүр рүү буцах 🌈
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-7">
        <span className="inline-block rounded-full bg-[#FFF5D6] px-3 py-1 text-[11px] font-extrabold text-[#9A5B00]">
          🌈 WINGHOUSE · Захиалга баталгаажуулах
        </span>
        <h1 className="mt-1.5 font-display text-3xl sm:text-5xl font-bold text-[#243066]">
          Хүргэлт &amp; Төлбөр
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Delivery Zone */}
          <section className="kids-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#36489E] flex items-center gap-2">
              <Truck className="h-5 w-5 text-[#EB4235]" />
              1. Хүргэлтийн төрөл сонгох
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {DELIVERY_ZONES.map((z) => {
                const fee = calculateDeliveryFee(z.id, cartSubtotal);
                const selected = deliveryZone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setDeliveryZone(z.id)}
                    className={`rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                      selected
                        ? "border-[#36489E] bg-[#36489E] text-white shadow-md"
                        : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066] hover:border-[#2B8BE9]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-extrabold leading-snug">{z.name}</span>
                    </div>
                    <div className="mt-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          selected
                            ? "bg-[#FFD11A] text-[#243066]"
                            : "bg-[#E9F9E0] text-[#3F7B16]"
                        }`}
                      >
                        {fee === 0 ? "ҮНЭГҮЙ 🎉" : formatMnt(fee)}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-[10px] font-semibold ${
                        selected ? "text-[#DCE6FF]" : "text-[#5D6894]"
                      }`}
                    >
                      {z.eta}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Customer */}
          <section className="kids-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#36489E] flex items-center gap-2">
              <User className="h-5 w-5 text-[#2B8BE9]" />
              2. Хүлээн авагчийн мэдээлэл
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-[#36489E] mb-1">
                  Овог, нэр *
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Жишээ: Д. Болормаа"
                  className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-bold text-[#243066] focus:border-[#2B8BE9] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-[#36489E] mb-1">
                  Утасны дугаар *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="8005xxxx"
                  className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-bold text-[#243066] focus:border-[#2B8BE9] focus:outline-none"
                />
              </div>
            </div>

            {deliveryZone !== "pickup" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-[#36489E] mb-1">
                    Дүүрэг / Аймаг
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-bold text-[#243066]"
                  >
                    {UB_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-[#36489E] mb-1">
                    И-мэйл (заавал биш)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-bold text-[#243066]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-extrabold text-[#36489E] mb-1">
                    Хүргэлтийн хаяг (орцны үүдэн дээр хүлээж авна) *
                  </label>
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Хороо, хотхон, байр, орц эсвэл орон нутгийн унааны мэдээлэл"
                    className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-bold text-[#243066]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-extrabold text-[#36489E] mb-1">
                Нэмэлт тэмдэглэл
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Хүүхдийн нас, нэмэлт хүсэлт..."
                className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-bold text-[#243066]"
              />
            </div>
          </section>

          {/* 3. Payment */}
          <section className="kids-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#36489E] flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#F7941D]" />
              3. Төлбөрийн хэрэгсэл
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("qpay")}
                className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left cursor-pointer ${
                  paymentMethod === "qpay"
                    ? "border-[#2B8BE9] bg-[#2B8BE9] text-white"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066]"
                }`}
              >
                <Sparkles className="h-5 w-5 shrink-0 mt-0.5 text-[#FFD11A]" />
                <div>
                  <div className="text-sm font-extrabold">QPay QR (Шууд)</div>
                  <div className="text-[11px] opacity-90">
                    Хаан, Голомт, ХХБ, SocialPay, MonPay
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("bank_transfer")}
                className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left cursor-pointer ${
                  paymentMethod === "bank_transfer"
                    ? "border-[#36489E] bg-[#36489E] text-white"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066]"
                }`}
              >
                <Landmark className="h-5 w-5 shrink-0 mt-0.5 text-[#FFD11A]" />
                <div>
                  <div className="text-sm font-extrabold">Дансаар шилжүүлэх</div>
                  <div className="text-[11px] opacity-90">
                    Захиалгын дугаараа гүйлгээний утгад бичнэ
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* 4. eBarimt */}
          <section className="kids-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#36489E] flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#6FBF35]" />
              4. И-Баримт (eBarimt)
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEbarimtType("B2C_RECEIPT")}
                className={`rounded-2xl border-2 px-4 py-3 text-xs font-extrabold cursor-pointer ${
                  ebarimtType === "B2C_RECEIPT"
                    ? "border-[#EB4235] bg-[#EB4235] text-white"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066]"
                }`}
              >
                Хувь хүн (Сугалаатай)
              </button>
              <button
                type="button"
                onClick={() => setEbarimtType("B2B_RECEIPT")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 px-4 py-3 text-xs font-extrabold cursor-pointer ${
                  ebarimtType === "B2B_RECEIPT"
                    ? "border-[#EB4235] bg-[#EB4235] text-white"
                    : "border-[#E6ECF8] bg-[#FFFDF8] text-[#243066]"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                Байгууллага (ААН)
              </button>
            </div>
            {ebarimtType === "B2B_RECEIPT" && (
              <div>
                <label className="block text-xs font-extrabold text-[#36489E] mb-1">
                  Байгууллагын регистр (7 оронтой тоо) *
                </label>
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  maxLength={7}
                  value={companyRd}
                  onChange={(e) => setCompanyRd(e.target.value.replace(/\D/g, ""))}
                  placeholder="Жишээ: 5221937"
                  className="w-full rounded-2xl border-2 border-[#E6ECF8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-mono font-bold text-[#243066]"
                />
              </div>
            )}
          </section>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="rounded-[2rem] border-2 border-[#FFD11A] bg-[#36489E] p-6 text-white space-y-5 shadow-xl">
            <h2 className="font-display text-2xl font-bold text-[#FFD11A]">
              Захиалгын жагсаалт ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantLabel || "std"}`}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-2.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-14 w-14 rounded-xl object-cover bg-white" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-extrabold">{item.name}</div>
                    <div className="text-[11px] text-[#DCE6FF]">
                      {item.quantity} ш × {formatMnt(item.price)}
                    </div>
                  </div>
                  <div className="text-xs font-extrabold text-[#FFD11A]">
                    {formatMnt(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-white/15 pt-4 text-sm">
              <div className="flex justify-between text-[#DCE6FF]">
                <span>Барааны дүн</span>
                <span className="font-bold">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#DCE6FF]">
                <span>Хүргэлт</span>
                <span className="font-extrabold text-[#8DC63F]">
                  {deliveryFee === 0 ? "ҮНЭГҮЙ 🎉" : formatMnt(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between items-baseline border-t border-white/15 pt-3">
                <span className="font-extrabold">Нийт төлөх</span>
                <span className="font-display text-3xl font-bold text-[#FFD11A]">
                  {formatMnt(total)}
                </span>
              </div>
            </div>

            {error && (
              <div className="rounded-2xl bg-[#EB4235] px-4 py-3 text-xs font-bold text-white">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="toy-btn-yellow w-full rounded-2xl py-4 text-sm font-extrabold cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? "Захиалга үүсгэж байна..."
                : `Захиалга баталгаажуулах · ${formatMnt(total)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
