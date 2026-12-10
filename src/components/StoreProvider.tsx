"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, CatalogProduct } from "@/lib/types";
import { getEffectivePrice } from "@/lib/catalog";

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: number[];
  cartCount: number;
  cartSubtotal: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: CatalogProduct, qty?: number, variantLabel?: string) => void;
  removeFromCart: (productId: number, variantLabel?: string) => void;
  updateQty: (productId: number, qty: number, variantLabel?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
}

const CART_KEY = "winghouse_cart_v1";
const WISHLIST_KEY = "winghouse_wishlist_v1";

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const rawCart = window.localStorage.getItem(CART_KEY);
        if (rawCart) {
          const parsed = JSON.parse(rawCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const rawWish = window.localStorage.getItem(WISHLIST_KEY);
        if (rawWish) {
          const parsed = JSON.parse(rawWish);
          if (Array.isArray(parsed)) setWishlist(parsed);
        }
      } catch {
        // ignore
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3000);
  }, []);

  const addToCart = useCallback(
    (product: CatalogProduct, qty = 1, variantLabel?: string) => {
      const effectivePrice = getEffectivePrice(product);
      const image = product.images[0] || "/images/wh-logo-cropped.png";

      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && (i.variantLabel || "") === (variantLabel || "")
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: effectivePrice,
            originalPrice: product.price,
            image,
            quantity: qty,
            variantLabel,
          },
        ];
      });
      setDrawerOpen(true);
      showToast(`"${product.name}" сагсанд орлоо! 🎒`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: number, variantLabel?: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && (i.variantLabel || "") === (variantLabel || ""))
      )
    );
  }, []);

  const updateQty = useCallback((productId: number, qty: number, variantLabel?: string) => {
    if (qty <= 0) {
      setCart((prev) =>
        prev.filter(
          (i) => !(i.productId === productId && (i.variantLabel || "") === (variantLabel || ""))
        )
      );
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && (i.variantLabel || "") === (variantLabel || "")
          ? { ...i, quantity: qty }
          : i
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: number) => {
      setWishlist((prev) => {
        if (prev.includes(productId)) {
          showToast("Хадгалснаас хаслаа");
          return prev.filter((id) => id !== productId);
        }
        showToast("Хөөрхөн жагсаалтдаа хадгаллаа! 💛");
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((id: number) => wishlist.includes(id), [wishlist]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.quantity, 0), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toast,
      showToast,
    }),
    [
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      drawerOpen,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toast,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          className="fixed bottom-24 lg:bottom-6 right-4 z-50 max-w-sm rounded-3xl border-2 border-[#FFD11A] bg-[#36489E] px-4 py-3 text-xs font-bold text-white shadow-xl"
        >
          {toast.text}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
