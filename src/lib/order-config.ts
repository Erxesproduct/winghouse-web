import type {
  DeliveryZoneConfig,
  DeliveryZoneId,
  OrderStatusId,
  OrderStatusMeta,
} from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD = 100_000;

export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    id: "ub-standard",
    name: "Улаанбаатар хотын бүсэд",
    subtitle: "100,000₮-өөс дээш ҮНЭГҮЙ · 48–72 цаг",
    fee: 5_000,
    freeOver: FREE_DELIVERY_THRESHOLD,
    eta: "48–72 цаг",
    description:
      "Улаанбаатар хотын бүсэд 100,000₮-өөс дээш үнийн дүнд хүргэлт үнэгүй. 100,000₮ хүртэлх захиалгад 5,000₮. Хүргэлтийг орцны үүдэн дээр хүлээж авна уу.",
  },
  {
    id: "countryside",
    name: "Хөдөө орон нутгийн унаанд хүргэх",
    subtitle: "100,000₮-өөс дээш унаанд хүргэх ҮНЭГҮЙ",
    fee: 5_000,
    freeOver: FREE_DELIVERY_THRESHOLD,
    eta: "2–4 ажлын өдөр",
    description:
      "100,000₮-өөс дээш худалдан авалтыг орон нутгийн унаанд үнэгүй хүргэж өгнө (хот хоорондын тээврийн хөлсийг хүлээн авагч тал төлнө).",
  },
  {
    id: "pickup",
    name: "Дэлгүүрээс өөрөө авах (Үнэгүй)",
    subtitle: "Shangri-La Mall, 2 давхарт, Могжоохон булан",
    fee: 0,
    freeOver: 0,
    eta: "Бэлэн болсон даруйд",
    description:
      "WINGHOUSE албан ёсны тасаг — Shangri-La Mall, 2 давхарт, Могжоохон булан дээрээс өөрөө ирж авна (Утас: 80058195).",
  },
];

export const ORDER_STATUSES: Record<OrderStatusId, OrderStatusMeta> = {
  pending_payment: {
    id: "pending_payment",
    label: "Төлбөр хүлээгдэж байна",
    description: "Бүтээгдэхүүн + хүргэлтийн төлбөр 100% төлөгдсөнөөр захиалга баталгаажна.",
    step: 1,
    color: "bg-[#FFF5D6] text-[#9A5B00] border-[#FFD11A]",
  },
  paid: {
    id: "paid",
    label: "Төлбөр төлөгдсөн",
    description: "Төлбөр амжилттай хүлээн авч, eBarimt цахим баримт үүслээ.",
    step: 2,
    color: "bg-[#E9F9E0] text-[#2F6B10] border-[#8DC63F]",
  },
  confirmed: {
    id: "confirmed",
    label: "Захиалга баталгаажсан",
    description: "WINGHOUSE баг таны захиалгыг шалгаж баталгаажууллаа.",
    step: 3,
    color: "bg-[#E8F4FF] text-[#1D54A6] border-[#2B7DE9]",
  },
  preparing: {
    id: "preparing",
    label: "Хөөрхөн савлаж байна",
    description: "Таны хүүхдийн цүнх болон дагалдах хэрэгслийг нямбай шалган савлаж байна.",
    step: 4,
    color: "bg-[#FFF0F7] text-[#B8286B] border-[#FF7BAC]",
  },
  shipped: {
    id: "shipped",
    label: "Хүргэлтэд гарсан",
    description: "Хүргэлтийн жолооч эсвэл орон нутгийн унаанд хүлээлгэн өглөө.",
    step: 5,
    color: "bg-[#EEF1FF] text-[#36489E] border-[#36489E]/40",
  },
  delivered: {
    id: "delivered",
    label: "Хүргэгдсэн",
    description: "Захиалга амжилттай хүрлээ! Хүүхдэд тань баяр баясгалан хүсье!",
    step: 6,
    color: "bg-[#E9F9E0] text-[#255C0B] border-[#6FBF35]",
  },
  cancelled: {
    id: "cancelled",
    label: "Цуцлагдсан",
    description: "Энэхүү захиалга цуцлагдсан байна.",
    step: 0,
    color: "bg-red-50 text-red-700 border-red-200",
  },
};

export const UB_DISTRICTS = [
  "Сүхбаатар дүүрэг (СБД)",
  "Хан-Уул дүүрэг (ХУД)",
  "Баянзүрх дүүрэг (БЗД)",
  "Баянгол дүүрэг (БГД)",
  "Чингэлтэй дүүрэг (ЧД)",
  "Сонгинохайрхан дүүрэг (СХД)",
  "Налайх дүүрэг",
  "Орон нутаг",
];

export const BANK_TRANSFER_INFO = {
  bankName: "Хаан Банк (WINGHOUSE Mongolia)",
  accountHolder: "WINGHOUSE BRAND (Shangri-La Mall)",
  phone: "80058195",
  note: "Гүйлгээний утга дээр захиалгын дугаар болон утасны дугаараа бичнэ үү. Төлбөр 100% шилжсэнээр захиалга баталгаажна.",
};

export function getDeliveryZone(id: DeliveryZoneId): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.id === id) ?? DELIVERY_ZONES[0];
}

export function calculateDeliveryFee(zoneId: DeliveryZoneId, subtotal: number): number {
  const zone = getDeliveryZone(zoneId);
  if (zone.fee === 0) return 0;
  if (zone.freeOver !== null && subtotal >= zone.freeOver) return 0;
  return zone.fee;
}
