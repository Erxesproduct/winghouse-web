import { NextRequest, NextResponse } from "next/server";
import { checkQPayPayment, markQPayInvoicePaid } from "@/lib/qpay";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") || "";
  const expected = process.env.QPAY_CALLBACK_SECRET || "";
  if (expected && token !== expected) {
    return NextResponse.json({ error: "Invalid callback token" }, { status: 401 });
  }

  const invoiceId =
    req.nextUrl.searchParams.get("invoice_id") ||
    req.nextUrl.searchParams.get("qpay_payment_id") ||
    "";
  const orderNumber = req.nextUrl.searchParams.get("order") || "";

  if (invoiceId) {
    const status = await checkQPayPayment(invoiceId);
    if (status.paid || invoiceId.startsWith("QPAY-WH-")) {
      markQPayInvoicePaid(invoiceId);
    }
  }

  return NextResponse.json({
    ok: true,
    order: orderNumber || null,
    invoiceId: invoiceId || null,
    receivedAt: new Date().toISOString(),
  });
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as {
    invoice_id?: string;
    orderNumber?: string;
  };
  if (body.invoice_id) {
    markQPayInvoicePaid(body.invoice_id);
  }
  return NextResponse.json({
    ok: true,
    invoiceId: body.invoice_id || null,
    order: body.orderNumber || null,
    receivedAt: new Date().toISOString(),
  });
}
