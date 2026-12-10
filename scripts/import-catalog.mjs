import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 21937;
const DOMAIN = "winghousemongolia.com";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56);
  return `${base || "item"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImages(raw, fallback) {
  const out = [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = [];
    }
  }
  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      const url = typeof item === "string" ? item : item?.url;
      if (typeof url === "string" && url.startsWith("http") && !out.includes(url)) {
        out.push(url);
      }
    }
  }
  if (typeof fallback === "string" && fallback.startsWith("http") && !out.includes(fallback)) {
    out.unshift(fallback);
  }
  // Keep up to 6 images per product to keep catalog.json compact across 910 products
  return out.slice(0, 6);
}

function parseOptions(raw) {
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function flattenCategories(nodes) {
  const out = [];
  for (const node of nodes || []) {
    if (node.status && node.status !== "enabled") continue;
    out.push({
      id: Number(node.id),
      name: String(node.name || "").trim(),
      parentId: node.parent_id ? Number(node.parent_id) : null,
      image: node.image || null,
      productCount: 0,
      children: flattenCategories(node.children || []),
    });
  }
  return out;
}

function buildNameMap(roots, map = new Map()) {
  for (const n of roots) {
    map.set(n.id, n.name);
    if (n.children?.length) buildNameMap(n.children, map);
  }
  return map;
}

function inferCharacter(name, catIds) {
  const upper = String(name || "").toUpperCase();
  if (catIds.includes(278594) || /\bHK\d{3,4}\b/.test(upper) || upper.includes("HELLO KITTY")) return "hello-kitty";
  if (catIds.includes(278593) || /\bSC\d{3,4}\b/.test(upper) || upper.includes("SANRIO") || upper.includes("KUROMI") || upper.includes("CINNAMOROLL") || upper.includes("MELODY")) return "sanrio";
  if (catIds.includes(278595) || /\bMF\d{3,4}\b/.test(upper) || upper.includes("MIFFY")) return "miffy";
  if (catIds.includes(279392) || /\bPK\d{3,4}\b|\bPM\d{3,4}\b/.test(upper) || upper.includes("POKEMON") || upper.includes("PIKACHU")) return "pokemon";
  if (catIds.includes(278605) || /\bFR\d{3,4}\b|\bFZ\d{3,4}\b/.test(upper) || upper.includes("FROZEN")) return "frozen";
  if (catIds.includes(278602) || /\bDS\d{3,4}\b|\bDN\d{3,4}\b/.test(upper) || upper.includes("DISNEY") || upper.includes("MINNIE") || upper.includes("MICKEY")) return "disney";
  if (catIds.includes(278600) || /\bMV\d{3,4}\b/.test(upper) || upper.includes("MARVEL") || upper.includes("SPIDER") || upper.includes("IRON")) return "marvel";
  if (catIds.includes(278606) || /\bML\d{3,4}\b/.test(upper) || upper.includes("MOLANG")) return "molang";
  if (catIds.includes(278603) || /\bDZ\d{3,4}\b|\bDM\d{3,4}\b/.test(upper) || upper.includes("DIMONZOO")) return "dimonzoo";
  if (catIds.includes(278604) || /\bFB\d{3,4}\b/.test(upper) || upper.includes("FLYBOT")) return "flybot";
  if (catIds.includes(278596) || catIds.includes(282831) || /\bOX\d{3,4}\b/.test(upper) || upper.includes("OXFORD")) return "oxford";
  if (catIds.includes(278599) || /\bPS\d{3,4}\b/.test(upper) || upper.includes("PSG") || upper.includes("PARIS")) return "psg";
  if (catIds.includes(278597) || /\bYL\d{3,4}\b/.test(upper) || upper.includes("YALE")) return "yale";
  if (catIds.includes(278598) || /\bWH\d{3,4}\b/.test(upper) || upper.includes("WINGHOUSE")) return "winghouse";
  return "other";
}

function inferWorldGroup(name, catIds) {
  const lower = String(name || "").toLowerCase();
  const hasAny = (ids) => ids.some((id) => catIds.includes(id));

  if (hasAny([168776, 168800, 168803, 168805, 168806, 168804]) || lower.includes("бээлий") || lower.includes("ороолт") || lower.includes("цасны") || lower.includes("өвөл") || lower.includes("чихэвч")) {
    return "winter-snow";
  }
  if (hasAny([168775, 168811, 168794, 168796, 168797, 168798, 168799]) || lower.includes("шүхэр") || lower.includes("бороо") || lower.includes("усны гутал") || lower.includes("бассейн") || lower.includes("углааш") || lower.includes("цув") || lower.includes("малгай")) {
    return "summer-rain";
  }
  if (hasAny([276985, 278585, 278586, 278587, 278588, 278589]) || lower.includes("аялал") || lower.includes("паспорт") || lower.includes("тээш") || lower.includes("чемодан")) {
    return "travel";
  }
  if (hasAny([167387, 167396]) || lower.includes("үзэг") || lower.includes("харандаа") || lower.includes("түрийвч")) {
    return "stationery-wallets";
  }
  if (hasAny([168766, 168771, 168770, 168780, 168781, 331296, 168782, 168784, 168767, 278590, 168783, 168769, 168785, 277906]) || lower.includes("цүнх") || lower.includes("үүргэвч") || lower.includes("уут") || lower.includes("паск")) {
    return "bags";
  }
  return "accessories";
}

function inferAgeGroup(catIds) {
  if (catIds.includes(168778) || catIds.includes(168780) || catIds.includes(168781)) return "toddler";
  if (catIds.includes(168844) || catIds.includes(168771)) return "kids";
  if (catIds.includes(168779) || catIds.includes(168782)) return "junior";
  return "all";
}

function inferGender(catIds, character) {
  if (catIds.includes(322596)) return "boy";
  if (catIds.includes(322594) || catIds.includes(168767)) return "girl";
  if (character === "hello-kitty" || character === "frozen") return "girl";
  if (character === "marvel" || character === "psg" || character === "flybot") return "boy";
  return "unisex";
}

function countTree(nodes, products) {
  for (const node of nodes) {
    countTree(node.children, products);
    node.productCount = products.filter(
      (p) => p.categoryId === node.id || p.categoryIds.includes(node.id)
    ).length;
  }
}

async function run() {
  console.log(`[import] Fetching WINGHOUSE BRAND (${DOMAIN}, shop ${SHOP_ID})...`);
  const shopRes = await fetch(
    `https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`,
    { signal: AbortSignal.timeout(20000) }
  ).then((r) => r.json());

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load winghousemongolia.com shop metadata");

  const categories = flattenCategories(shopRes?.data?.categories || []);
  const nameMap = buildNameMap(categories);

  let page = 1;
  const rawProducts = [];
  while (page <= 40) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(25000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 20) break;
    page++;
  }

  console.log(`[import] Fetched ${rawProducts.length} products across ${page} pages.`);

  const products = rawProducts.map((p) => {
    const name = String(p.name || "").trim();
    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(p.images, p.image);
    const description = cleanHtmlToText(p.description || "");
    const shortDescription =
      cleanHtmlToText(p.short_description || "") || description.split("\n")[0] || "";

    const rawCatId = Number(p.category_id || 0);
    const catIds = Array.isArray(p.category_ids) && p.category_ids.length > 0
      ? [...new Set(p.category_ids.map(Number).filter((x) => x > 0))]
      : rawCatId > 0
        ? [rawCatId]
        : [168766];
    const categoryId = rawCatId > 0 ? rawCatId : catIds[0];

    const character = inferCharacter(name, catIds);
    const worldGroup = inferWorldGroup(name, catIds);
    const ageGroup = inferAgeGroup(catIds);
    const gender = inferGender(catIds, character);

    const stock = Number(p.stock ?? 0);
    const inStock = p.has_inventory === false ? true : stock > 0;

    return {
      id: Number(p.id),
      slug: slugify(name, p.id),
      name,
      sku: p.sku || null,
      price,
      salePrice,
      discountPercent,
      stock,
      inStock,
      images,
      shortDescription,
      description,
      categoryId,
      categoryName: nameMap.get(categoryId) ?? "Цүнх ба дагалдах хэрэгсэл",
      categoryIds: catIds,
      worldGroup,
      character,
      ageGroup,
      gender,
      options: parseOptions(p.options),
      featured: Boolean(p.featured) || (salePrice !== null && images.length >= 3),
    };
  });

  countTree(categories, products);

  const snapshot = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    shop: {
      id: Number(shop.id),
      name: "WINGHOUSE",
      tagline: "Солонгосын албан ёсны хүүхдийн цүнх, дүрийн дагалдах хэрэгсэл",
      logo: shop.logo || "/images/wh-logo-cropped.png",
      phone: String(shop.phone || "80058195"),
      email: String(shop.email || "info@winghousemongolia.com"),
      address: String(shop.address || "Shangri-La Mall, 2 давхарт, Могжоохон булан"),
      facebookUrl:
        shop.facebook_url || "https://www.facebook.com/Winghouse.mongolia?mibextid=JRoKGi",
      instagramUrl:
        "https://www.instagram.com/winghouse_mongolia/",
      paymentRule:
        shop.payment_rule ||
        "Та бүтээгдэхүүний төлбөр дээр хүргэлтийн төлбөрөө 100% төлсөнөөр захиалга баталгаажна.",
      deliveryRule:
        shop.delivery_rule ||
        "Улаанбаатар хотын бүсэд 100,000 төгрөгөөс дээш үнийн дүнд хүргэлт үнэгүй. 100,000 төгрөгөөс дээш үнийн дүнтэй худалдан авалт орон нутгийн унаанд хүргэж өгөхөд үнэгүй. Хүргэлт 48–72 цагийн дотор очно.",
      freeDeliveryThreshold: 100_000,
    },
    categories,
    products,
  };

  const outPath = path.join(process.cwd(), "src", "data", "catalog.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(snapshot), "utf8");

  const worldCounts = {};
  const charCounts = {};
  for (const p of products) {
    worldCounts[p.worldGroup] = (worldCounts[p.worldGroup] || 0) + 1;
    charCounts[p.character] = (charCounts[p.character] || 0) + 1;
  }
  console.log(`[import] Saved ${products.length} products to ${outPath} (${Math.round(fs.statSync(outPath).size / 1024)} KB)`);
  console.log("[import] Worlds:", JSON.stringify(worldCounts));
  console.log("[import] Characters:", JSON.stringify(charCounts));
}

run().catch((err) => {
  console.error("[import] ERROR:", err);
  process.exit(1);
});
