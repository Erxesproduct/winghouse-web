import { NextRequest, NextResponse } from "next/server";
import type {
  CartItem,
  DeliveryZoneId,
  EBarimtReceiptType,
  OrderCustomer,
  OrderRecord,
  OrderStatusId,
  PaymentMethodId,
} from "@/lib/types";
import { getEffectivePrice, getProductById } from "@/lib/catalog";
import { calculateDeliveryFee, getDeliveryZone } from "@/lib/order-config";
import {
  checkQPayPayment,
  createQPayInvoice,
  markQPayInvoicePaid,
} from "@/lib/qpay";
import { issueEBarimtReceipt, validateCompanyRd } from "@/lib/ebarimt";
import {
  generateOrderNumber,
  getOrder,
  listOrders,
  saveOrder,
  updateOrderStatus,
} from "@/lib/order-store";

export async function GET(req: NextRequest) {
  const orderNumber = req.nextUrl.searchParams.get("orderNumber");
  if (orderNumber) {
    const order = getOrder(orderNumber.trim());
    if (!order) {
      return NextResponse.json({ error: "Захиалга олдсонгүй" }, { status: 404 });
    }
    return NextResponse.json({ order });
  }
  return NextResponse.json({ orders: listOrders() });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      items?: Array<{
        productId: number;
        quantity: number;
        variantLabel?: string;
      }>;
      deliveryZone?: DeliveryZoneId;
      paymentMethod?: PaymentMethodId;
      customer?: OrderCustomer;
      ebarimtType?: EBarimtReceiptType;
      ebarimtCompanyRd?: string;
    };

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Сагс хоосон байна" }, { status: 400 });
    }

    const customer = body.customer;
    if (!customer?.fullName?.trim() || !customer?.phone?.trim()) {
      return NextResponse.json(
        { error: "Захиалагчийн нэр болон утасны дугаар шаардлагатай" },
        { status: 400 }
      );
    }

    const deliveryZone: DeliveryZoneId = body.deliveryZone || "ub-standard";
    if (deliveryZone !== "pickup" && !customer.address?.trim()) {
      return NextResponse.json(
        { error: "Хүргэлтийн хаягаа оруулна уу" },
        { status: 400 }
      );
    }

    const ebarimtType: EBarimtReceiptType =
      body.ebarimtType === "B2B_RECEIPT" ? "B2B_RECEIPT" : "B2C_RECEIPT";
    let companyRd: string | undefined;
    if (ebarimtType === "B2B_RECEIPT") {
      const check = validateCompanyRd(body.ebarimtCompanyRd || "");
      if (!check.valid) {
        return NextResponse.json({ error: check.error }, { status: 400 });
      }
      companyRd = check.normalized;
    }

    const resolvedItems: CartItem[] = [];
    for (const raw of body.items) {
      const product = getProductById(Number(raw.productId));
      if (!product) {
        return NextResponse.json(
          { error: `Бүтээгдэхүүн олдсонгүй (#${raw.productId})` },
          { status: 400 }
        );
      }
      const qty = Math.max(1, Math.min(99, Math.round(Number(raw.quantity || 1))));
      const unitPrice = getEffectivePrice(product);
      resolvedItems.push({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: unitPrice,
        originalPrice: product.price,
        image: product.images[0] || "/images/wh-logo-cropped.png",
        quantity: qty,
        variantLabel: raw.variantLabel,
      });
    }

    const subtotal = resolvedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const zone = getDeliveryZone(deliveryZone);
    const deliveryFee = calculateDeliveryFee(deliveryZone, subtotal);
    const total = subtotal + deliveryFee;

    const orderNumber = generateOrderNumber();
    const paymentMethod: PaymentMethodId =
      body.paymentMethod === "bank_transfer" ? "bank_transfer" : "qpay";

    let qpay = undefined;
    if (paymentMethod === "qpay") {
      qpay = await createQPayInvoice({
        orderNumber,
        amount: total,
        description: `WINGHOUSE захиалга ${orderNumber}`,
      });
    }

    const now = new Date().toISOString();
    const order: OrderRecord = {
      orderNumber,
      createdAt: now,
      updatedAt: now,
      status: "pending_payment",
      statusHistory: [{ status: "pending_payment", timestamp: now, note: "Захиалга үүсгэгдлээ" }],
      items: resolvedItems,
      subtotal,
      deliveryZone: zone.id,
      deliveryZoneName: zone.name,
      deliveryFee,
      total,
      paymentMethod,
      paymentStatus: "unpaid",
      qpay,
      customer: {
        fullName: customer.fullName.trim(),
        phone: customer.phone.trim(),
        email: customer.email?.trim() || undefined,
        district: customer.district?.trim() || undefined,
        address:
          deliveryZone === "pickup"
            ? "Shangri-La Mall, 2 давхарт, Могжоохон булан"
            : customer.address.trim(),
        note: customer.note?.trim() || undefined,
      },
      ebarimtType,
      ebarimtCompanyRd: companyRd,
    };

    saveOrder(order);
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Захиалга үүсгэхэд алдаа гарлаа";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      orderNumber?: string;
      action?: "confirm_payment" | "check_qpay" | "advance_status";
      status?: OrderStatusId;
    };

    const orderNumber = String(body.orderNumber || "").trim();
    const order = getOrder(orderNumber);
    if (!order) {
      return NextResponse.json({ error: "Захиалга олдсонгүй" }, { status: 404 });
    }

    if (body.action === "check_qpay" && order.qpay) {
      const check = await checkQPayPayment(order.qpay.invoiceId);
      if (check.paid && order.paymentStatus !== "paid") {
        order.paymentStatus = "paid";
        order.qpay.status = "PAID";
        updateOrderStatus(orderNumber, "paid", "QPay төлбөр баталгаажлаа");
        if (!order.ebarimt) {
          order.ebarimt = await issueEBarimtReceipt({
            orderNumber: order.orderNumber,
            amount: order.total,
            receiptType: order.ebarimtType,
            customerTin: order.ebarimtCompanyRd,
            items: order.items.map((i) => ({ name: i.name, qty: i.quantity, unitPrice: i.price })),
          });
        }
      }
      return NextResponse.json({ order, paid: order.paymentStatus === "paid" });
    }

    if (body.action === "confirm_payment") {
      if (order.qpay) {
        markQPayInvoicePaid(order.qpay.invoiceId);
        order.qpay.status = "PAID";
      }
      if (order.paymentStatus !== "paid") {
        order.paymentStatus = "paid";
        updateOrderStatus(
          orderNumber,
          "paid",
          order.paymentMethod === "qpay"
            ? "QPay төлбөр баталгаажлаа (Demo)"
            : "Дансны шилжүүлэг баталгаажлаа"
        );
      }
      if (!order.ebarimt) {
        order.ebarimt = await issueEBarimtReceipt({
          orderNumber: order.orderNumber,
          amount: order.total,
          receiptType: order.ebarimtType,
          customerTin: order.ebarimtCompanyRd,
          items: order.items.map((i) => ({ name: i.name, qty: i.quantity, unitPrice: i.price })),
        });
      }
      return NextResponse.json({ order });
    }

    if (body.action === "advance_status" && body.status) {
      updateOrderStatus(orderNumber, body.status);
      return NextResponse.json({ order });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Алдаа гарлаа";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
