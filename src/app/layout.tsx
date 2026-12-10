import type { Metadata, Viewport } from "next";
import { Comfortaa, Nunito } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const comfortaa = Comfortaa({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-comfortaa",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WINGHOUSE Mongolia — Хүүхдийн цүнх & Хөөрхөн дүрийн ертөнц",
    template: "%s | WINGHOUSE Mongolia",
  },
  description:
    "WINGHOUSE Mongolia — Sanrio, Hello Kitty, Miffy, Pokemon, Disney, Frozen, Marvel албан ёсны хүүхдийн сурагч цүнх, үүргэвч, үзэгний сав, борооны шүхэр, өвлийн бээлий. 100,000₮+ үнэгүй хүргэлттэй.",
  keywords: [
    "WINGHOUSE Mongolia",
    "winghousemongolia.com",
    "хүүхдийн цүнх",
    "сурагч цүнх",
    "Sanrio цүнх",
    "Hello Kitty цүнх",
    "Miffy",
    "Shangri-La Mall Могжоохон булан",
  ],
};

export const viewport: Viewport = {
  themeColor: "#36489E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${comfortaa.variable} ${nunito.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#FFD11A]/50 selection:text-[#243066]">
        <StoreProvider>
          <Header />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <CartDrawer />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
