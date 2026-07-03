import type { Metadata } from "next";
import { Oswald, Nunito } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Tropico Nuts — Premium Cashews & Nuts",
  description:
    "24 bold flavours — trail mixes packed with nutrition and roasted nuts seasoned to perfection. Roasted not fried, zero preservatives, resealable 45g packs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${nunito.variable}`}>
      <body className="bg-cream text-ink font-body text-[15px] leading-[1.55] antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
