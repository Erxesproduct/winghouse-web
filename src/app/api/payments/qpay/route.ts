import { NextRequest, NextResponse } from "next/server";
import {
  checkQPayPayment,
  createQPayInvoice,
  isQPayLiveConfigured,
  markQPayInvoicePaid,
} from "@/lib/qpay";

export async function GET(req: NextRequest) {
  const invoiceId = req.nextUrl.searchParams.get("invoiceId");
  if (!invoiceId) {
    return NextResponse.json({
      configured: isQPayLiveConfigured(),
      mode: isQPayLiveConfigured() ? "live" : "sandbox",
    });
  }
  const result = await checkQPayPayment(invoiceId);
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action?: "create" | "check" | "simulate_paid";
      orderNumber?: string;
      amount?: number;
      description?: string;
      invoiceId?: string;
    };

    if (body.action === "check" && body.invoiceId) {
      const status = await checkQPayPayment(body.invoiceId);
      return NextResponse.json(status);
    }

    if (body.action === "simulate_paid" && body.invoiceId) {
      if (isQPayLiveConfigured() && !body.invoiceId.startsWith("QPAY-WH-")) {
        return NextResponse.json(
          { error: "Simulation disabled for live QPay invoices" },
          { status: 403 }
        );
      }
      const updated = markQPayInvoicePaid(body.invoiceId);
      return NextResponse.json({
        paid: true,
        status: "PAID",
        mode: "sandbox",
        invoiceId: body.invoiceId,
        orderNumber: updated?.senderInvoiceNo || null,
      });
    }

    const orderNumber = String(body.orderNumber || "").trim();
    const amount = Number(body.amount || 0);
    if (!orderNumber || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "orderNumber and positive amount are required" },
        { status: 400 }
      );
    }

    const invoice = await createQPayInvoice({
      orderNumber,
      amount,
      description: body.description || `WINGHOUSE захиалга ${orderNumber}`,
    });
    return NextResponse.json({ invoice });
  } catch (err) {
    const message = err instanceof Error ? err.message : "QPay request failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
