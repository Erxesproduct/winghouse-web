import catalogData from "@/data/catalog.json";
import type {
  AgeGroupKey,
  CatalogCategory,
  CatalogProduct,
  CatalogSnapshot,
  CharacterKey,
  GenderKey,
  ShopMetadata,
  WorldGroupKey,
} from "@/lib/types";

const snapshot = catalogData as unknown as CatalogSnapshot;

export const SHOP: ShopMetadata = snapshot.shop;
export const CATEGORIES: CatalogCategory[] = snapshot.categories;
export const PRODUCTS: CatalogProduct[] = snapshot.products;
export const IMPORTED_AT: string = snapshot.importedAt;

export const WORLD_META: Record<
  WorldGroupKey,
  {
    id: WorldGroupKey;
    label: string;
    emoji: string;
    subtitle: string;
    bg: string;
    border: string;
    accent: string;
  }
> = {
  bags: {
    id: "bags",
    label: "Цүнх & Үүргэвч",
    emoji: "🎒",
    subtitle: "Сурагч цүнх, цэцэрлэгийн үүргэвч, хөтлөгчтэй ба мөр цүнх",
    bg: "bg-[#FFF0EE]",
    border: "border-[#EB4235]/30",
    accent: "#EB4235",
  },
  "stationery-wallets": {
    id: "stationery-wallets",
    label: "Үзэгний сав & Түрийвч",
    emoji: "✏️",
    subtitle: "Хөөрхөн чихтэй түрийвч, харандааны сав ба хичээлийн хэрэгсэл",
    bg: "bg-[#FFF8DF]",
    border: "border-[#F7941D]/35",
    accent: "#F7941D",
  },
  "summer-rain": {
    id: "summer-rain",
    label: "Зун ба Бороо",
    emoji: "☔",
    subtitle: "Борооны шүхэр, цув, усны гутал, малгай, бассейны цүнх",
    bg: "bg-[#E9F6FF]",
    border: "border-[#2B7DE9]/30",
    accent: "#2B7DE9",
  },
  "winter-snow": {
    id: "winter-snow",
    label: "Өвөл ба Цас",
    emoji: "⛄",
    subtitle: "Дулаахан цасны бээлий, малгай ороолт, үслэг чихэвч",
    bg: "bg-[#EEF1FF]",
    border: "border-[#36489E]/30",
    accent: "#36489E",
  },
  travel: {
    id: "travel",
    label: "Аялалд",
    emoji: "✈️",
    subtitle: "Ачааны цүнх, паспортын гэр, хаягийн зүүлт, цүнх цэгцлэгч",
    bg: "bg-[#F0FAEA]",
    border: "border-[#6FBF35]/35",
    accent: "#6FBF35",
  },
  accessories: {
    id: "accessories",
    label: "Гоёл & Бусад",
    emoji: "🎀",
    subtitle: "Цүнхний чимэглэл, бугуйн цаг, хормогч, углааш",
    bg: "bg-[#FFF0F7]",
    border: "border-[#E95D9B]/35",
    accent: "#E95D9B",
  },
};

export const CHARACTER_META: Array<{
  id: CharacterKey;
  label: string;
  emoji: string;
  color: string;
  pillBg: string;
}> = [
  { id: "sanrio", label: "Sanrio", emoji: "🎀", color: "#E95D9B", pillBg: "bg-[#FFF0F7] text-[#B8286B] border-[#E95D9B]/35" },
  { id: "hello-kitty", label: "Hello Kitty", emoji: "🐱", color: "#EB4235", pillBg: "bg-[#FFF0EE] text-[#C42B20] border-[#EB4235]/35" },
  { id: "miffy", label: "Miffy", emoji: "🐰", color: "#F7941D", pillBg: "bg-[#FFF5E6] text-[#B85F00] border-[#F7941D]/35" },
  { id: "pokemon", label: "Pokemon", emoji: "⚡", color: "#E5A800", pillBg: "bg-[#FFFBE6] text-[#8F6700] border-[#FFD11A]/60" },
  { id: "disney", label: "Disney", emoji: "✨", color: "#2B7DE9", pillBg: "bg-[#EAF4FF] text-[#1757B0] border-[#2B7DE9]/35" },
  { id: "frozen", label: "Frozen", emoji: "❄️", color: "#38BDF8", pillBg: "bg-[#ECFAFF] text-[#0C6E99] border-[#38BDF8]/40" },
  { id: "marvel", label: "Marvel", emoji: "🦸", color: "#D92D20", pillBg: "bg-[#FEF0F0] text-[#A81C13] border-[#D92D20]/35" },
  { id: "molang", label: "Molang", emoji: "🍡", color: "#F472B6", pillBg: "bg-[#FDF2F8] text-[#9D174D] border-[#F472B6]/40" },
  { id: "dimonzoo", label: "Dimonzoo", emoji: "🦕", color: "#6FBF35", pillBg: "bg-[#F1FAE8] text-[#3F7B16] border-[#6FBF35]/40" },
  { id: "flybot", label: "Flybot", emoji: "🤖", color: "#4F46E5", pillBg: "bg-[#EEF2FF] text-[#3730A3] border-[#4F46E5]/35" },
  { id: "winghouse", label: "Winghouse", emoji: "🌈", color: "#36489E", pillBg: "bg-[#EEF1FF] text-[#28367A] border-[#36489E]/35" },
  { id: "oxford", label: "Oxford", emoji: "🎓", color: "#1E3A8A", pillBg: "bg-[#EFF6FF] text-[#1E3A8A] border-[#1E3A8A]/30" },
];

export const AGE_GROUPS: Array<{
  id: AgeGroupKey;
  label: string;
  range: string;
  emoji: string;
  color: string;
}> = [
  { id: "toddler", label: "Бага нас · Цэцэрлэг", range: "1–5 нас", emoji: "🐣", color: "#FF7BAC" },
  { id: "kids", label: "Бага анги · Сурагч", range: "6–10 нас", emoji: "🎒", color: "#F7941D" },
  { id: "junior", label: "Өсвөр нас · Junior", range: "11+ нас", emoji: "🚀", color: "#2B7DE9" },
];

export function formatMnt(amount: number): string {
  const n = Math.round(Number(amount || 0));
  return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}₮`;
}

export function getEffectivePrice(p: CatalogProduct): number {
  return p.salePrice !== null && p.salePrice > 0 && p.salePrice < p.price
    ? p.salePrice
    : p.price;
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: number): CatalogProduct | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCharacterInfo(key: CharacterKey) {
  return CHARACTER_META.find((c) => c.id === key) ?? null;
}

export function getFeaturedProducts(limit = 8): CatalogProduct[] {
  const withImgs = PRODUCTS.filter((p) => p.inStock && p.images.length >= 2);
  // Pick a delightful variety across characters & worlds
  const seenChars = new Set<string>();
  const diverse: CatalogProduct[] = [];
  for (const p of withImgs) {
    if (!seenChars.has(p.character) && p.character !== "other") {
      diverse.push(p);
      seenChars.add(p.character);
    }
    if (diverse.length >= limit) break;
  }
  if (diverse.length < limit) {
    const ids = new Set(diverse.map((d) => d.id));
    for (const p of withImgs) {
      if (!ids.has(p.id)) {
        diverse.push(p);
        ids.add(p.id);
      }
      if (diverse.length >= limit) break;
    }
  }
  return diverse;
}

export function getProductsByWorld(world: WorldGroupKey): CatalogProduct[] {
  return PRODUCTS.filter((p) => p.worldGroup === world);
}

export function getProductsByCharacter(char: CharacterKey): CatalogProduct[] {
  return PRODUCTS.filter((p) => p.character === char);
}

export function getRelatedProducts(product: CatalogProduct, limit = 4): CatalogProduct[] {
  const sameChar = PRODUCTS.filter(
    (p) => p.id !== product.id && p.character === product.character && p.images.length > 0
  );
  const sameWorld = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.character !== product.character &&
      p.worldGroup === product.worldGroup &&
      p.images.length > 0
  );
  return [...sameChar, ...sameWorld].slice(0, limit);
}

export function filterProducts(opts: {
  query?: string;
  world?: WorldGroupKey | "all";
  character?: CharacterKey | "all";
  age?: AgeGroupKey | "all";
  gender?: GenderKey | "all";
  onSaleOnly?: boolean;
  inStockOnly?: boolean;
  sort?: "featured" | "price-asc" | "price-desc" | "newest";
}): CatalogProduct[] {
  let list = [...PRODUCTS];

  if (opts.world && opts.world !== "all") {
    list = list.filter((p) => p.worldGroup === opts.world);
  }
  if (opts.character && opts.character !== "all") {
    list = list.filter((p) => p.character === opts.character);
  }
  if (opts.age && opts.age !== "all") {
    list = list.filter((p) => p.ageGroup === opts.age || p.ageGroup === "all");
  }
  if (opts.gender && opts.gender !== "all") {
    list = list.filter((p) => p.gender === opts.gender || p.gender === "unisex");
  }
  if (opts.onSaleOnly) {
    list = list.filter((p) => p.salePrice !== null && p.salePrice < p.price);
  }
  if (opts.inStockOnly) {
    list = list.filter((p) => p.inStock);
  }
  if (opts.query && opts.query.trim()) {
    const q = opts.query.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.character.toLowerCase().includes(q) ||
        (p.sku && p.sku.toLowerCase().includes(q))
    );
  }

  switch (opts.sort) {
    case "price-asc":
      list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
      break;
    case "price-desc":
      list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
      break;
    case "newest":
      list.sort((a, b) => b.id - a.id);
      break;
    default:
      list.sort(
        (a, b) =>
          Number(b.inStock) - Number(a.inStock) ||
          Number(b.featured) - Number(a.featured) ||
          b.id - a.id
      );
      break;
  }

  return list;
}
