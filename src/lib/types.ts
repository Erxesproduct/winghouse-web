export interface ProductOption {
  name: string;
  values: string[];
}

export type CharacterKey =
  | "sanrio"
  | "hello-kitty"
  | "miffy"
  | "pokemon"
  | "disney"
  | "frozen"
  | "marvel"
  | "molang"
  | "dimonzoo"
  | "flybot"
  | "winghouse"
  | "oxford"
  | "psg"
  | "yale"
  | "other";

export type AgeGroupKey = "toddler" | "kids" | "junior" | "all";
export type GenderKey = "boy" | "girl" | "unisex";

export type WorldGroupKey =
  | "bags"
  | "stationery-wallets"
  | "summer-rain"
  | "winter-snow"
  | "travel"
  | "accessories";

export interface CatalogProduct {
  id: number;
  slug: string;
  name: string;
  sku: string | null;
  price: number;
  salePrice: number | null;
  discountPercent: number | null;
  stock: number;
  inStock: boolean;
  images: string[];
  shortDescription: string;
  description: string;
  categoryId: number;
  categoryName: string;
  categoryIds: number[];
  worldGroup: WorldGroupKey;
  character: CharacterKey;
  ageGroup: AgeGroupKey;
  gender: GenderKey;
  options: ProductOption[];
  featured: boolean;
}

export interface CatalogCategory {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  productCount: number;
  children: CatalogCategory[];
}

export interface ShopMetadata {
  id: number;
  name: string;
  tagline: string;
  logo: string;
  phone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  paymentRule: string;
  deliveryRule: string;
  freeDeliveryThreshold: number;
}

export interface CatalogSnapshot {
  importedAt: string;
  sourceDomain: string;
  shop: ShopMetadata;
  categories: CatalogCategory[];
  products: CatalogProduct[];
}

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  quantity: number;
  variantLabel?: string;
}

export type DeliveryZoneId =
  | "ub-standard"
  | "countryside"
  | "pickup";

export interface DeliveryZoneConfig {
  id: DeliveryZoneId;
  name: string;
  subtitle: string;
  fee: number;
  freeOver: number | null;
  eta: string;
  description: string;
}

export type OrderStatusId =
  | "pending_payment"
  | "paid"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderStatusMeta {
  id: OrderStatusId;
  label: string;
  description: string;
  step: number;
  color: string;
}

export type PaymentMethodId = "qpay" | "bank_transfer";
export type EBarimtReceiptType = "B2C_RECEIPT" | "B2B_RECEIPT";

export interface EBarimtReceipt {
  id: string;
  billId: string;
  ddtd: string;
  lottery: string | null;
  qrData: string;
  receiptType: EBarimtReceiptType;
  customerTin: string | null;
  customerName: string | null;
  amount: number;
  vat: number;
  cityTax: number;
  createdAt: string;
  mode: "live" | "sandbox";
}

export interface QPayBankLink {
  name: string;
  description: string;
  logo: string;
  link: string;
}

export interface QPayInvoiceData {
  invoiceId: string;
  senderInvoiceNo: string;
  qrText: string;
  qrImage: string;
  shortUrl: string;
  urls: QPayBankLink[];
  amount: number;
  status: "OPEN" | "PAID" | "CANCELLED";
  mode: "live" | "sandbox";
  createdAt: string;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email?: string;
  district?: string;
  address: string;
  note?: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatusId;
  statusHistory: Array<{
    status: OrderStatusId;
    timestamp: string;
    note?: string;
  }>;
  items: CartItem[];
  subtotal: number;
  deliveryZone: DeliveryZoneId;
  deliveryZoneName: string;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethodId;
  paymentStatus: "unpaid" | "paid";
  qpay?: QPayInvoiceData;
  customer: OrderCustomer;
  ebarimtType: EBarimtReceiptType;
  ebarimtCompanyRd?: string;
  ebarimt?: EBarimtReceipt;
}
