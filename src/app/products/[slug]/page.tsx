import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import {
  PRODUCTS,
  formatMnt,
  getEffectivePrice,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export const dynamicParams = true;

export function generateStaticParams() {
  return PRODUCTS.slice(0, 60).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Бүтээгдэхүүн олдсонгүй" };
  return {
    title: product.name,
    description: `${product.name} — ${formatMnt(getEffectivePrice(product))}. WINGHOUSE Mongolia албан ёсны хүүхдийн цүнх & дагалдах хэрэгсэл.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#5D6894]">
        <Link href="/" className="hover:text-[#EB4235]">
          Нүүр
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-[#EB4235]">
          Дэлгүүр
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-[#243066]">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      <section className="mt-14 border-t-2 border-dashed border-[#E6ECF8] pt-10">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#243066] mb-6">
          Төстэй хөөрхөн бараанууд ✨
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
