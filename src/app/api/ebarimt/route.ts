import { NextRequest, NextResponse } from "next/server";
import {
  isEBarimtLiveConfigured,
  issueEBarimtReceipt,
  validateCompanyRd,
} from "@/lib/ebarimt";
import type { EBarimtReceiptType } from "@/lib/types";

export async function GET(req: NextRequest) {
  const rd = req.nextUrl.searchParams.get("rd");
  if (rd !== null) {
    const check = validateCompanyRd(rd);
    if (!check.valid) {
      return NextResponse.json({ valid: false, error: check.error }, { status: 400 });
    }
    return NextResponse.json({
      valid: true,
      rd: check.normalized,
      companyName: `ААН (РД: ${check.normalized})`,
      mode: isEBarimtLiveConfigured() ? "live" : "sandbox",
    });
  }
  return NextResponse.json({
    configured: isEBarimtLiveConfigured(),
    mode: isEBarimtLiveConfigured() ? "live" : "sandbox",
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      orderNumber?: string;
      amount?: number;
      receiptType?: EBarimtReceiptType;
      customerTin?: string;
      items?: Array<{ name: string; qty: number; unitPrice: number }>;
    };

    const orderNumber = String(body.orderNumber || "").trim();
    const amount = Number(body.amount || 0);
    const receiptType: EBarimtReceiptType =
      body.receiptType === "B2B_RECEIPT" ? "B2B_RECEIPT" : "B2C_RECEIPT";

    if (!orderNumber || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "orderNumber and positive amount are required" },
        { status: 400 }
      );
    }

    if (receiptType === "B2B_RECEIPT") {
      const check = validateCompanyRd(body.customerTin || "");
      if (!check.valid) {
        return NextResponse.json({ error: check.error }, { status: 400 });
      }
    }

    const receipt = await issueEBarimtReceipt({
      orderNumber,
      amount,
      receiptType,
      customerTin: body.customerTin,
      items:
        Array.isArray(body.items) && body.items.length > 0
          ? body.items
          : [{ name: "WINGHOUSE захиалга", qty: 1, unitPrice: amount }],
    });

    return NextResponse.json({ receipt });
  } catch (err) {
    const message = err instanceof Error ? err.message : "eBarimt issue failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
