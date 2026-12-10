import crypto from "node:crypto";
import type { QPayBankLink, QPayInvoiceData } from "@/lib/types";

const QPAY_BASE_URL = process.env.QPAY_BASE_URL || "https://merchant.qpay.mn/v2";
const QPAY_USERNAME = process.env.QPAY_USERNAME || "";
const QPAY_PASSWORD = process.env.QPAY_PASSWORD || "";
const QPAY_INVOICE_CODE = process.env.QPAY_INVOICE_CODE || "";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://winghouse-web.vercel.app";

export function isQPayLiveConfigured(): boolean {
  return Boolean(QPAY_USERNAME && QPAY_PASSWORD && QPAY_INVOICE_CODE);
}

const g = globalThis as unknown as {
  __whQPayInvoices?: Map<string, QPayInvoiceData>;
};
if (!g.__whQPayInvoices) {
  g.__whQPayInvoices = new Map<string, QPayInvoiceData>();
}
const invoiceStore = g.__whQPayInvoices;

function buildDemoQrSvgDataUri(text: string): string {
  const hash = crypto.createHash("sha256").update(text).digest();
  const cells: string[] = [];
  const size = 21;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder =
        (x < 7 && y < 7) ||
        (x >= size - 7 && y < 7) ||
        (x < 7 && y >= size - 7);
      let on = false;
      if (inFinder) {
        const lx = x < 7 ? x : x - (size - 7);
        const ly = y < 7 ? y : y - (size - 7);
        on =
          lx === 0 ||
          lx === 6 ||
          ly === 0 ||
          ly === 6 ||
          (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4);
      } else {
        const bit = hash[(x * 7 + y * 13) % hash.length] & (1 << ((x + y) % 8));
        on = bit !== 0;
      }
      if (on) {
        cells.push(`<rect x="${x + 2}" y="${y + 2}" width="1" height="1" fill="#2A3472"/>`);
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" shape-rendering="crispEdges"><rect width="25" height="25" fill="#FFFDF7"/>${cells.join("")}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

function defaultBankLinks(qrText: string): QPayBankLink[] {
  const enc = encodeURIComponent(qrText);
  return [
    { name: "Khan Bank", description: "Хаан Банк", logo: "https://qpay.mn/q/logo/khanbank.png", link: `khanbank://q?qPay_QRcode=${enc}` },
    { name: "Golomt Bank", description: "Голомт Банк", logo: "https://qpay.mn/q/logo/golomtbank.png", link: `golomtbank://q?qPay_QRcode=${enc}` },
    { name: "TDB Online", description: "Худалдаа Хөгжлийн Банк", logo: "https://qpay.mn/q/logo/tdbbank.png", link: `tdbbank://q?qPay_QRcode=${enc}` },
    { name: "State Bank", description: "Төрийн Банк", logo: "https://qpay.mn/q/logo/statebank.png", link: `statebank://q?qPay_QRcode=${enc}` },
    { name: "XacBank", description: "ХасБанк", logo: "https://qpay.mn/q/logo/xacbank.png", link: `xacbank://q?qPay_QRcode=${enc}` },
    { name: "SocialPay", description: "SocialPay", logo: "https://qpay.mn/q/logo/socialpay.png", link: `socialpay-payment://q?qPay_QRcode=${enc}` },
    { name: "MonPay", description: "MonPay", logo: "https://qpay.mn/q/logo/monpay.png", link: `monpay://q?qPay_QRcode=${enc}` },
  ];
}

async function getQPayAccessToken(): Promise<string> {
  const auth = Buffer.from(`${QPAY_USERNAME}:${QPAY_PASSWORD}`).toString("base64");
  const res = await fetch(`${QPAY_BASE_URL}/auth/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}` },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`QPay auth failed (${res.status})`);
  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("QPay access_token missing");
  return data.access_token;
}

export async function createQPayInvoice(params: {
  orderNumber: string;
  amount: number;
  description: string;
}): Promise<QPayInvoiceData> {
  const amount = Math.max(100, Math.round(params.amount));

  if (isQPayLiveConfigured()) {
    const token = await getQPayAccessToken();
    const callbackSecret = process.env.QPAY_CALLBACK_SECRET || "";
    const callbackUrl = `${SITE_URL}/api/payments/qpay/callback?order=${encodeURIComponent(params.orderNumber)}${callbackSecret ? `&token=${encodeURIComponent(callbackSecret)}` : ""}`;

    const res = await fetch(`${QPAY_BASE_URL}/invoice`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        invoice_code: QPAY_INVOICE_CODE,
        sender_invoice_no: params.orderNumber,
        invoice_receiver_code: "terminal",
        invoice_description: params.description,
        amount,
        callback_url: callbackUrl,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) throw new Error(`QPay invoice create failed (${res.status})`);
    const data = (await res.json()) as {
      invoice_id: string;
      qr_text: string;
      qr_image: string;
      qPay_shortUrl?: string;
      urls?: QPayBankLink[];
    };

    const invoice: QPayInvoiceData = {
      invoiceId: data.invoice_id,
      senderInvoiceNo: params.orderNumber,
      qrText: data.qr_text,
      qrImage: data.qr_image.startsWith("data:") ? data.qr_image : `data:image/png;base64,${data.qr_image}`,
      shortUrl: data.qPay_shortUrl || `${SITE_URL}/orders/${params.orderNumber}`,
      urls: data.urls && data.urls.length > 0 ? data.urls : defaultBankLinks(data.qr_text),
      amount,
      status: "OPEN",
      mode: "live",
      createdAt: new Date().toISOString(),
    };
    invoiceStore.set(invoice.invoiceId, invoice);
    return invoice;
  }

  const invoiceId = `QPAY-WH-${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
  const qrText = `QPAY:WINGHOUSE:${params.orderNumber}:${amount}:MNT:${invoiceId}`;
  const invoice: QPayInvoiceData = {
    invoiceId,
    senderInvoiceNo: params.orderNumber,
    qrText,
    qrImage: buildDemoQrSvgDataUri(qrText),
    shortUrl: `${SITE_URL}/orders/${params.orderNumber}`,
    urls: defaultBankLinks(qrText),
    amount,
    status: "OPEN",
    mode: "sandbox",
    createdAt: new Date().toISOString(),
  };
  invoiceStore.set(invoice.invoiceId, invoice);
  return invoice;
}

export async function checkQPayPayment(invoiceId: string): Promise<{
  paid: boolean;
  status: "OPEN" | "PAID" | "CANCELLED";
  mode: "live" | "sandbox";
}> {
  const cached = invoiceStore.get(invoiceId);
  if (cached?.status === "PAID") {
    return { paid: true, status: "PAID", mode: cached.mode };
  }

  if (isQPayLiveConfigured() && !invoiceId.startsWith("QPAY-WH-")) {
    const token = await getQPayAccessToken();
    const res = await fetch(`${QPAY_BASE_URL}/payment/check`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        object_type: "INVOICE",
        object_id: invoiceId,
        offset: { page_number: 1, page_limit: 10 },
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) {
      const data = (await res.json()) as { count?: number; paid_amount?: number };
      const paid = Number(data.count || 0) > 0 || Number(data.paid_amount || 0) > 0;
      if (paid && cached) cached.status = "PAID";
      return { paid, status: paid ? "PAID" : "OPEN", mode: "live" };
    }
  }

  return {
    paid: false,
    status: cached?.status || "OPEN",
    mode: cached?.mode || "sandbox",
  };
}

export function markQPayInvoicePaid(invoiceId: string): QPayInvoiceData | null {
  const inv = invoiceStore.get(invoiceId);
  if (inv) {
    inv.status = "PAID";
    return inv;
  }
  return null;
}
