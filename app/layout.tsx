import type { Metadata } from "next";
import { Unbounded, Rubik } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tropico Nuts — Premium Cashews & Nuts",
  description:
    "25 bold flavours — trail mixes packed with nutrition and roasted nuts seasoned to perfection. Roasted not fried, zero preservatives, resealable packs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${unbounded.variable} ${rubik.variable}`}>
      <body className="bg-cream text-ink font-body text-[15px] leading-[1.55] antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
