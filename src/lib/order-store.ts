import crypto from "node:crypto";
import type { OrderRecord, OrderStatusId } from "@/lib/types";

const g = globalThis as unknown as {
  __whOrders?: Map<string, OrderRecord>;
};

if (!g.__whOrders) {
  g.__whOrders = new Map<string, OrderRecord>();
}

const ordersMap = g.__whOrders;

export function generateOrderNumber(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomInt(1000, 9999);
  return `WH-${y}${m}${d}-${rand}`;
}

export function saveOrder(order: OrderRecord): OrderRecord {
  ordersMap.set(order.orderNumber, order);
  return order;
}

export function getOrder(orderNumber: string): OrderRecord | null {
  return ordersMap.get(orderNumber) ?? null;
}

export function listOrders(): OrderRecord[] {
  return Array.from(ordersMap.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function updateOrderStatus(
  orderNumber: string,
  status: OrderStatusId,
  note?: string
): OrderRecord | null {
  const order = ordersMap.get(orderNumber);
  if (!order) return null;
  const now = new Date().toISOString();
  order.status = status;
  order.updatedAt = now;
  order.statusHistory.push({ status, timestamp: now, note });
  return order;
}
