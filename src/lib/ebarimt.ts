import crypto from "node:crypto";
import type { EBarimtReceipt, EBarimtReceiptType } from "@/lib/types";

const POSAPI_URL = process.env.EBARIMT_POSAPI_URL || "";
const MERCHANT_TIN = process.env.EBARIMT_MERCHANT_TIN || "";
const DISTRICT_CODE = process.env.EBARIMT_DISTRICT_CODE || "25"; // СБД Shangri-La Mall
const BRANCH_NO = process.env.EBARIMT_BRANCH_NO || "001";
const POS_NO = process.env.EBARIMT_POS_NO || "0001";
const VAT_ENABLED = process.env.EBARIMT_VAT_ENABLED === "true";

export function isEBarimtLiveConfigured(): boolean {
  return Boolean(POSAPI_URL && MERCHANT_TIN);
}

export function validateCompanyRd(rd: string): { valid: boolean; normalized: string; error?: string } {
  const normalized = String(rd || "").replace(/\s+/g, "").trim();
  if (!/^\d{7}$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: "Байгууллагын регистр (РД) яг 7 оронтой тоо байх ёстой.",
    };
  }
  return { valid: true, normalized };
}

function generateLotteryCode(): string {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const l1 = letters[crypto.randomInt(0, letters.length)];
  const l2 = letters[crypto.randomInt(0, letters.length)];
  const digits = String(crypto.randomInt(10000000, 99999999));
  return `${l1}${l2} ${digits}`;
}

function generateDdtd(): string {
  const now = new Date();
  const y = now.getFullYear().toString();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomInt(100000000, 999999999).toString();
  return `${MERCHANT_TIN || "5221937"}${y}${m}${d}${BRANCH_NO}${rand}`;
}

export async function issueEBarimtReceipt(params: {
  orderNumber: string;
  amount: number;
  receiptType: EBarimtReceiptType;
  customerTin?: string;
  items: Array<{ name: string; qty: number; unitPrice: number }>;
}): Promise<EBarimtReceipt> {
  const amount = Math.round(params.amount);
  const vat = VAT_ENABLED ? Math.round((amount / 11) * 100) / 100 : 0;
  const cityTax = 0;

  let normalizedTin: string | null = null;
  if (params.receiptType === "B2B_RECEIPT") {
    const check = validateCompanyRd(params.customerTin || "");
    if (!check.valid) throw new Error(check.error || "Invalid 7-digit company RD");
    normalizedTin = check.normalized;
  }

  if (isEBarimtLiveConfigured()) {
    const payload = {
      type: params.receiptType,
      branchNo: BRANCH_NO,
      posNo: POS_NO,
      districtCode: DISTRICT_CODE,
      merchantTin: MERCHANT_TIN,
      customerTin: normalizedTin || undefined,
      totalAmount: amount,
      totalVAT: vat,
      totalCityTax: cityTax,
      billIdSuffix: params.orderNumber.slice(-6),
      receipts: [
        {
          totalAmount: amount,
          taxType: VAT_ENABLED ? "VAT_ABLE" : "VAT_FREE",
          merchantTin: MERCHANT_TIN,
          totalVAT: vat,
          totalCityTax: cityTax,
          items: params.items.map((item, idx) => ({
            name: item.name,
            barCode: `WH${String(idx + 1).padStart(6, "0")}`,
            barCodeType: "UNDEFINED",
            classificationCode: "4202120",
            measureUnit: "ш",
            qty: item.qty,
            unitPrice: item.unitPrice,
            totalAmount: item.qty * item.unitPrice,
            totalVAT: VAT_ENABLED ? Math.round(((item.qty * item.unitPrice) / 11) * 100) / 100 : 0,
            totalCityTax: 0,
          })),
        },
      ],
      payments: [{ code: "PAYMENT_CARD", status: "PAID", paidAmount: amount }],
    };

    const res = await fetch(`${POSAPI_URL.replace(/\/$/, "")}/rest/receipt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`PosAPI error (${res.status})`);
    const data = (await res.json()) as {
      id?: string;
      billId?: string;
      lottery?: string;
      qrData?: string;
      customerName?: string;
    };

    const ddtd = data.id || data.billId || generateDdtd();
    return {
      id: ddtd,
      billId: data.billId || ddtd,
      ddtd,
      lottery: params.receiptType === "B2C_RECEIPT" ? data.lottery || null : null,
      qrData: data.qrData || `EBARIMT:${ddtd}:${amount}`,
      receiptType: params.receiptType,
      customerTin: normalizedTin,
      customerName: data.customerName || (normalizedTin ? `Байгууллага (РД: ${normalizedTin})` : null),
      amount,
      vat,
      cityTax,
      createdAt: new Date().toISOString(),
      mode: "live",
    };
  }

  const ddtd = generateDdtd();
  const lottery = params.receiptType === "B2C_RECEIPT" ? generateLotteryCode() : null;
  const qrData = `EBARIMT:SANDBOX:WINGHOUSE:${ddtd}:${amount}:${params.receiptType}${normalizedTin ? `:${normalizedTin}` : ""}`;

  return {
    id: ddtd,
    billId: ddtd,
    ddtd,
    lottery,
    qrData,
    receiptType: params.receiptType,
    customerTin: normalizedTin,
    customerName: normalizedTin ? `ААН (РД: ${normalizedTin})` : null,
    amount,
    vat,
    cityTax,
    createdAt: new Date().toISOString(),
    mode: "sandbox",
  };
}
